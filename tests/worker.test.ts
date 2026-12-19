import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { createMatch, type Action } from '../src/game/rules.ts'
import { computerReply, createComputerSearch } from '../src/game/table.ts'
import type { SearchRequest, SearchResult } from '../src/game/worker.ts'

function mockWorkers(t: TestContext) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'Worker')
  const workers: Engine[] = []
  class Engine {
    requests: SearchRequest[] = []
    terminated = false
    onmessage?: (event: { data: SearchResult }) => void
    onerror?: () => void
    constructor() { workers.push(this) }
    postMessage(request: SearchRequest) { this.requests.push(request) }
    terminate() { this.terminated = true }
    respond(request: number, at: number) {
      this.onmessage?.({ data: { id: this.requests[request].id, action: { type: 'flip', at } } })
    }
    concede(request: number) {
      this.onmessage?.({ data: { id: this.requests[request].id, resign: true } })
    }
    offer(request: number) {
      this.onmessage?.({ data: {
        id: this.requests[request].id, action: { type: 'move', from: 31, to: 30 }, offerDraw: true,
      } })
    }
  }
  Object.defineProperty(globalThis, 'Worker', { configurable: true, value: Engine })
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'Worker', original)
    else Reflect.deleteProperty(globalThis, 'Worker')
  })
  return workers
}

test('單機預熱後跨回合重用 Worker，只傳公開棋局，過期結果不會搶走新回合', t => {
  const workers = mockWorkers(t)
  const engine = createComputerSearch()
  const { game } = createMatch(1)
  const replies: (Action | undefined)[] = []
  const reply = (action?: Action) => replies.push(action)
  engine.prepare()
  assert.equal(workers.length, 1)
  const worker = workers[0]
  assert.equal(worker.requests.length, 0)
  const release = engine.search(game, 'master', reply)
  assert.deepEqual(worker.requests[0], { id: 1, game, level: 'master' })
  worker.respond(0, 4)
  release()
  engine.search(game, 'normal', reply)
  assert.equal(workers.length, 1)
  assert.equal(worker.terminated, false)
  worker.respond(0, 8)
  worker.respond(1, 7)
  worker.respond(1, 6)
  assert.deepEqual(replies, [{ type: 'flip', at: 4 }, { type: 'flip', at: 7 }])
  engine.stop()
  assert.equal(worker.terminated, true)
})

test('中斷搜尋即終止運算，停用、重啟、錯誤與延遲回應不會重複落子', t => {
  const workers = mockWorkers(t)
  const engine = createComputerSearch()
  const { game } = createMatch(1)
  const replies: (Action | undefined)[] = []
  const search = () => engine.search(game, 'hard', action => replies.push(action))
  const cancel = search()
  cancel()
  assert.equal(workers[0].terminated, true)
  search()
  workers[0].respond(0, 11)
  workers[0].onerror?.()
  engine.stop()
  assert.equal(workers[1].terminated, true)
  workers[1].respond(0, 16)
  assert.deepEqual(replies, [])
  search()
  workers[2].onerror?.()
  assert.equal(workers[2].terminated, true)
  workers[2].respond(0, 23)
  search()
  workers[3].respond(0, 8)
  assert.deepEqual(replies, [undefined, { type: 'flip', at: 8 }])
  engine.stop()
})

test('電腦僅可在當前搜尋與己方回合認輸，遲到、重複、取消的認輸不生效', t => {
  const workers = mockWorkers(t)
  const engine = createComputerSearch()
  const match = createMatch(1)
  const replies: (Action | 'resigned' | undefined)[] = []
  const search = () => engine.search(match.game, 'hard', (a, resign) => replies.push(resign ? 'resigned' : a))
  search()
  workers[0].respond(0, 1)
  search()
  workers[0].concede(0)
  workers[0].concede(1)
  workers[0].concede(1)
  const cancel = search()
  cancel()
  workers[0].concede(2)
  assert.deepEqual(replies, [{ type: 'flip', at: 1 }, 'resigned'])
  const player = createMatch(0)
  assert.equal(computerReply(player, undefined, true), player)
  const end = computerReply(match, undefined, true)
  assert.deepEqual(end.game.result, { reason: 'resign', winner: 0 })
  assert.deepEqual(end.game.history, [])
  assert.equal(computerReply(end, undefined, true), end)
  assert.equal(computerReply(match).game.result, null)
})

test('同一個 Worker 的提和與落子一起送達，舊回合和重複訊息不會彈出提和', t => {
  const workers = mockWorkers(t)
  const engine = createComputerSearch()
  const match = createMatch(1)
  const replies: unknown[] = []
  const search = () => engine.search(match.game, 'normal', (a, resign, offer) => replies.push([a, !!resign, !!offer]))
  search()
  workers[0].respond(0, 4)
  search()
  workers[0].offer(0)
  workers[0].offer(1)
  workers[0].offer(1)
  const cancel = search()
  cancel()
  workers[0].offer(2)
  assert.deepEqual(replies, [
    [{ type: 'flip', at: 4 }, false, false],
    [{ type: 'move', from: 31, to: 30 }, false, true],
  ])
})
