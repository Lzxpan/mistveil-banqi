import {test} from 'node:test'
import assert from 'node:assert/strict'
import receiver from '../server/admob-receiver.mjs'

test('兩款通知保留原始編碼，喚醒後才回覆成功，拒絕時不重送',async t=>{
  const query='?ad_unit=1&reward_item=%E9%BB%9E%E6%95%B8&transaction_id=id%2B1&signature=test&key_id=17'
  const calls=[]
  const responses=[new Response('<html>Waking up</html>'),Response.json({}),Response.json({error:'拒絕'},{status:400})]
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    calls.push([url,options.redirect])
    return responses.shift()
  })
  const send=(path,method='GET')=>receiver.fetch(new Request('https://test.invalid'+path,{method,
    headers:{Authorization:'Bearer unused',Cookie:'unused'}}),{},{waitUntil(p){assert.ok(p instanceof Promise)}})
  assert.equal((await send('/other'+query)).status,404)
  assert.equal((await send('/banqi/ssv')).status,400)
  assert.equal((await send('/banqi/ssv'+query,'POST')).status,405)
  assert.equal((await send('/banqi/ssv'+query)).status,200)
  assert.equal((await send('/mahjong/ssv'+query)).status,400)
  assert.deepEqual(calls,['zeb2xdzs','zeb2xdzs','cbc6r6ef'].map(id=>['https://'+id+'.basicdeploy.com/mobile/ssv'+query,'manual']))
})

test('平台一直回傳網頁或連線中斷，不得當作收到獎勵',async t=>{
  let calls=0
  t.mock.method(globalThis,'fetch',async ()=>{
    if(++calls===1)throw Error('網路中斷')
    return new Response('<html>Waking up</html>')
  })
  const req=new Request('https://test.invalid/mahjong/ssv?ad_unit=1&transaction_id=2&signature=test&key_id=17')
  assert.equal((await receiver.fetch(req,{},{waitUntil(){}})).status,503)
  assert.equal(calls,4)
})
