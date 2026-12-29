// 2026-12-30 Steve Peng。休眠時平台會先回傳 HTML。只把原始簽章查詢交給指定遊戲，驗簽與入帳仍由遊戲主機處理。
const games = new Map([
  ['/banqi/ssv', 'https://zeb2xdzs.basicdeploy.com/mobile/ssv'],
  ['/mahjong/ssv', 'https://cbc6r6ef.basicdeploy.com/mobile/ssv']
])

function reply(status) {
  return new Response(status === 200 ? '{}' : null, {
    status, headers: {'Cache-Control': 'no-store', 'Content-Type': 'application/json', 'X-Robots-Tag': 'noindex'}
  })
}

// 只接受遊戲驗證完成的空 JSON。平台喚醒頁或短暫失聯可重送同一交易，主機拒絕時停止。
async function deliver(url) {
  for (let i = 0; i < 4; i++) {
    if (i) await new Promise(resolve => setTimeout(resolve, 1200))
    try {
      const response = await fetch(url, {redirect: 'manual', signal: AbortSignal.timeout(4000)})
      if (response.status === 200 && response.headers.get('content-type')?.startsWith('application/json') &&
          (await response.text()).trim() === '{}') return reply(200)
      if (response.status >= 300 && response.status < 500) return reply(400)
    } catch { /* 連線逾時或讀取中斷，保留相同的交易編號。 */ }
  }
  return reply(503)
}

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (request.method !== 'GET') return reply(405)
    if (url.pathname === '/') return new Response('霧隱暗棋與四方好局的廣告獎勵通知服務。請在遊戲內查詢點數。', {
      headers: {'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex'}
    })
    const target = games.get(url.pathname)
    if (!target) return reply(404)
    const query = url.search
    if (query.length > 4096 || !/&signature=[^&]+&key_id=\d+$/.test(query) ||
        !url.searchParams.get('transaction_id') || !url.searchParams.get('ad_unit')) return reply(400)
    const pending = deliver(target + query)
    ctx.waitUntil(pending)
    return pending
  }
}
