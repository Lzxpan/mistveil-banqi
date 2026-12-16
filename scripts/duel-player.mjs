// These two testers have only the visible board and the public rules of play.
// No access to the host, RNG seeds, game AI, WebSocket frames or storage.
import assert from 'node:assert/strict'
import { glyph, isPiece, legalActions, RANKS } from '../src/game/rules.ts'

const pieces = new Map(['red', 'black'].flatMap(side => RANKS.map(rank => {
  const piece = { side, rank }
  return [(side === 'red' ? '紅' : '黑') + glyph(piece), piece]
})))
const distance = (a,b) => Math.abs(a % 8 - b % 8) + Math.abs((a >> 3) - (b >> 3))

// Both seats see the same public position. Normalise the two perspectives.
export async function observe(page, seat) {
  const view = await page.locator('main .table').evaluate(table => {
    const mine = table.querySelector('.player.self')
    const other = table.querySelector('.player:not(.self)')
    const camp = player => player.querySelector('.camp')?.textContent
    const score = player => player.querySelector('.seal-meter')?.ariaLabel
    const titles = [...table.querySelectorAll('button.square')].map(s => s.ariaLabel)
    return {
      labels: titles.map(text => text.split(' ')[1]),
      seals: titles.flatMap((text,i) => text.includes('靈印') ? [i] : []),
      camps: [camp(mine), camp(other)], points: [score(mine), score(other)],
      used: [
        ['double','swap','diagonal'].filter(key => table.querySelector('.spell.'+key+'.spent')),
        [...other.querySelectorAll('.rival-skills .spent')].map(b => b.dataset.skill),
      ],
    }
  })
  assert.equal(view.labels.length,32)
  const order = pair => seat ? pair.reverse() : pair
  return {
    board: view.labels.map(text => {
      if (text === '暗子') return 'hidden'
      if (text === '空格') return null
      assert.ok(pieces.has(text), text)
      return pieces.get(text)
    }),
    seals: view.seals,
    scores: order(view.points.map(label => Number(label.match(/(\d+)\s*\//)[1]))),
    sides: order(view.camps.map(c => c === '紅方' ? 'red' : c === '黑方' ? 'black' : null)),
    used: order(view.used.map(skills => skills.sort())),
  }
}

// Public rulebook legality only. The two simple preference lists are fixed
// before play: 0 takes material more often, 1 contests and guards the seal.
export function preferences(view, seat, ownLast) {
  const [seal] = view.seals
  const { board, scores } = view
  const game = { ...view, turn:seat, variant:'seals', ruleset:'single5', result:null }
  const rival = 1 - seat
  const exposed = new Set(legalActions({...game, turn:rival})
    .filter(a => a.type === 'move' && a.to === seal).map(a => a.from))
  const alert = scores[rival] === 4 && exposed.size > 0
  const adj = at => board.filter((p,i) => isPiece(p) && p.side === view.sides[seat] && distance(i,at) === 1).length
  function priority(a) {
    if (a.type === 'flip') {
      const uncover = a.at === seal || a.second === seal
      if (alert && uncover) return 600 // deny swap, though a new capture may be possible
      const range = Math.min(distance(a.at,seal), a.second == null ? 12 : distance(a.second,seal))
      return 50 - range * 3 + (uncover ? 8 + adj(seal) * 7 : 0) +
        (a.second == null ? 0 : 8 - distance(a.second,seal) / 3)
    }
    const captured = board[a.to]
    const capture = isPiece(captured) ? 7 - RANKS.indexOf(captured.rank) : 0
    const approach = distance(a.from,seal) - distance(a.to,seal)
    const retreat = ownLast?.type === 'move' && ownLast.from === a.to && ownLast.to === a.from
    const skillCost = a.skill === 'swap' ? 90 : a.skill ? 24 : 0
    if (a.to === seal) return 1200 + capture - skillCost - RANKS.indexOf(board[a.from].rank)
    const protect = exposed.has(a.to) ? (alert ? 700 : 100) : 0
    return (capture ? (seat === 0 ? 135 : 78) + capture * 4 : 0) + protect +
      approach * (seat === 0 ? 55 : 91) - distance(a.to,seal) * 6 -
      skillCost - (retreat ? 56 : 0)
  }
  return legalActions(game).map(action => ({action, priority:priority(action)}))
    .sort((a,b) => b.priority - a.priority).map(x => x.action)
}

export async function play(page, action) {
  const at = n => page.locator('main .square[data-at="'+n+'"]')
  if (action.skill || action.second != null) await page.locator('main .spell.' + (action.skill ?? 'double')).click()
  await at(action.from ?? action.at).click()
  const dest = action.to ?? action.second
  if (dest != null) {
    // Verify the actual highlighted destination before committing.
    await page.locator('main .square.available[data-at="'+dest+'"]').click()
  }
}
