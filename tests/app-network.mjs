import { strict as check } from 'node:assert'
import { setTimeout as wait } from 'node:timers/promises'
import { WebSocket } from 'ws'

const origin='https://appassets.androidplatform.net'
const id=crypto.randomUUID()
async function until(ok,ms=7500) {
  const end=Date.now()+ms
  while(!ok()){ if(Date.now()>end)throw Error('Timeout: '+ok); await wait(15) }
}
async function api(path,session='',data={},expected=200){
  const r=await fetch(host+'/mobile/'+path,{method:'POST',headers:{origin,'content-type':'application/json',...(session?{authorization:'Bearer '+session}:{})},body:JSON.stringify(data)})
  const j=await r.json()
  check.equal(r.status,expected,j.error||path)
  return j
}
async function login(n='A') {
  const w=await api('test-login','',{fixture:id+n})
  check.equal(w.balance,5000)
  return w.session
}
async function balance(key,amount,held=0){
  const w=await api('status',key)
  check.deepEqual([w.balance,w.held,w.available],[amount,held,amount-held])
}
function connect(path,hello,key='') {
  const socket=new WebSocket(host.replace('http:','ws:')+'/'+path,{origin:key?origin:'https://lzxpan.github.io'})
  const c={socket,send:x=>socket.send(JSON.stringify(x)),chats:[],errors:[]}
  socket.onopen=()=>c.send({...hello,...(key?{appSession:key}:{}),visitor:crypto.randomUUID()})
  socket.onmessage=e=>{
    const msg=JSON.parse(e.data)
    if(msg.token)c.token=msg.token
    if(msg.state||msg.type==='state') c.s=msg.state||msg
    if(msg.chat && !Array.isArray(msg.chat) || msg.type==='chat') c.chats.push(msg.chat||msg.message)
    if(msg.error||msg.type==='error') c.errors.push(msg.error||msg.message)
  }
  return c
}
async function reward(key,before){
  const {ticket}=await api('ticket',key)
  const fake=await fetch(host+'/mobile/ssv?custom_data='+ticket+'&reward_amount=1000')
  check.equal(fake.status,400)
  await balance(key,before)
  for(let i=0;i<2;i++)await api('test-ad',key,{ticket})
  await balance(key,before+1000)
}

const host='http://127.0.0.1:18761'
const user=await login()
const second=await login('B')
let credit=5000
const open=(key,cmd)=>connect('ws',{version:6,rules:true,...cmd},key)
for(const [key1,key2,variant,quick] of [[user,'','classic',false],['',user,'seals',false],[user,second,'seals',true]]){
  const a=open(key1,{type:quick?'match':'create',name:'測試甲',variant})
  await until(()=>a.s)
  const code=a.s.code
  const b=open(key2,{type:quick?'match':'join',code,name:'白。痴',variant})
  await until(()=>a.s.dice && b.s?.dice)
  check.equal(code,b.s.code)
  check.equal(a.s.players[1].name,'棋友二')
  check.notEqual(a.token,b.token)
  check.ok(!JSON.stringify(a.s).includes(b.token))
  const round=1
  a.send({type:'chat',text:'將軍！',round})
  b.send({type:'chat',text:'好棋',round})
  await until(()=>a.chats.length===2 && b.chats.length===2)
  b.send({type:'chat',text:'白。痴',round})
  await until(()=>b.errors.some(x=>x.includes('敏感字')))
  check.equal(a.chats.length,2)
  a.send({type:'moderate',round,action:'report',id:a.chats.find(m=>m.seat===1).id})
  await until(()=>a.errors.some(x=>x.includes('已受理')))
  a.send({type:'moderate',round,action:'block'})
  await until(()=>a.s.blocked)
  for(let attempt=1;attempt<=10;attempt++){
    await balance(user,credit)
    for(const c of [a,b]) c.send({type:'roll',round,attempt})
    await until(()=>a.s.dice.attempt===attempt && a.s.dice.rolls.every(Boolean))
    await wait(2870)
    if(a.s.game)break
  }
  check.ok(a.s.game)
  check.deepEqual(a.s.game,b.s.game)
  credit-=100
  await balance(user,credit)
  b.send({type:'chat',text:'封鎖確認',round})
  await until(()=>b.chats.length===3)
  check.equal(a.chats.length,2)
  a.socket.close()
  await until(()=>!b.s.players[0].online)
  const r=open(key1,{type:'resume',token:a.token,code})
  await until(()=>r.s?.game)
  check.ok(r.s.blocked)
  check.ok(r.s.chat.every(m=>m.seat===0))
  await balance(user,credit)
  r.send({type:'resign'})
  await until(()=>b.s.game.result)
  check.equal(b.s.game.result.reason,'resign')
  r.send({type:'rematch'});b.send({type:'rematch'})
  await until(()=>r.s.round===2 && b.s.round===2)
  r.send({type:'order',round:2,preference:'first'})
  await until(()=>r.s.preference)
  await balance(user,credit)
  b.send({type:'order',round:2,preference:'second'})
  await until(()=>b.s.game)
  await balance(user,credit-=100)
  for(const c of [r,b]){c.send({type:'leave'});c.socket.close()}
  console.log(variant,quick?'quick':'friends',code,'nickname, chat, report, block, charge, reconnect, rematch',credit)
}
await reward(user,credit)
console.log('unsigned reward rejected, duplicate isolated callback granted once')
