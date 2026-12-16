import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { createMatch, type Action } from '../src/game/rules.ts'
import { createComputerSearch } from '../src/game/table.ts'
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
  const release = engine.search(game, 'hard', reply)
  assert.deepEqual(worker.requests[0], { id: 1, game, level: 'hard' })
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
