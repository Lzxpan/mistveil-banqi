import test from 'node:test'
import assert from 'node:assert/strict'
process.env.GAME_DATA=':memory:'
const w=await import('../server/wallet.ts')

test('同帳號換機、開局重送、兩次廣告回呼與交易重複',()=>{
  const initial=w.login('user')
  const u=w.identify(initial.session)
  assert.equal(initial.balance,5000)
  assert.equal(w.minimum,100)
  w.beginBanqi([u],'game')
  w.beginBanqi([u],'game')
  assert.equal(w.login('user').balance,4900)
  const ticket=w.issueTicket(u)
  w.grant(ticket,'transaction')
  w.grant(ticket,'transaction')
  assert.throws(()=>w.grant(ticket,'another'))
  assert.throws(()=>w.grant(w.issueTicket(u),'transaction'))
  assert.throws(()=>w.grant('unsigned','another'))
  assert.equal(w.wallet(u).balance,5900)
  w.logout(initial.session)
  assert.throws(()=>w.identify(initial.session))
})
test('首日不加發、台灣午夜自動補到 500，同日重送不重領',t=>{
  let time=Date.parse('2026-12-26T15:59:59Z')
  t.mock.method(Date,'now',()=>time)
  const u=w.identify(w.login('daily').session)
  for(let i=0;i<50;i++) w.beginBanqi([u],String(i))
  const other=w.identify(w.login('other').session)
  assert.throws(()=>w.beginBanqi([other,u],'both'))
  assert.equal(w.wallet(other).balance,5000)
  assert.equal(w.wallet(u).balance,0)
  assert.equal(w.refill(u).balance,0)
  assert.equal(w.wallet(u).free,0)
  time+=1000
  assert.equal(w.wallet(u).free,500)
  assert.equal(w.refill(u).balance,500)
  w.beginBanqi([u],'again')
  assert.equal(w.refill(u).free,400)
  assert.equal(w.login('daily').saved,0)
  time+=86400000
  assert.equal(w.wallet(u).free,500)
  time+=3*86400000
  assert.equal(w.wallet(u).balance,500)
})
test('免費點先扣，兩次廣告可累加，跨日與重新登入保留餘額',t=>{
  let time=Date.parse('2026-12-26T15:59:59Z')
  t.mock.method(Date,'now',()=>time)
  const u=w.identify(w.login('saved').session)
  const check=(free:number,saved:number)=>{
    const a=w.wallet(u)
    assert.deepEqual([a.free,a.saved,a.balance,a.available],[free,saved,free+saved,free+saved-a.held])
  }
  check(0,5000)
  time+=1000
  check(500,5000)
  for(const tx of ['ad-one','ad-two']){
    const ticket=w.issueTicket(u)
    w.grant(ticket,tx)
    w.grant(ticket,tx)
  }
  check(500,7000)
  for(let i=0;i<5;i++)w.beginBanqi([u],'free'+i)
  check(0,7000)
  w.beginBanqi([u],'paid')
  check(0,6900)
  time+=86400000
  assert.equal(w.login('saved').balance,7400)
  check(500,6900)
})
test('文字正規化、封鎖、檢舉及處理',()=>{
  for(const s of ['白　痴','幹.你 娘','Ｆｕｃｋ you','操你妈'])assert.ok(w.sensitive(s))
  assert.ok(!w.sensitive('這一手真好，謝謝指教！'))
  w.moderate('a','b','block','player','')
  assert.ok(w.blocked('a','b')&&!w.blocked('b','a'))
  w.moderate('a','b','unblock','player','')
  assert.ok(!w.blocked('a','b'))
  w.moderate('a','b','report','chat','原訊息')
  assert.throws(()=>w.moderate('a','b','report','chat','重複'))
  w.review(Number(w.pending()[0].id),'mute')
  assert.ok(w.muted('b'))
  assert.equal(w.pending().length,0)
})
