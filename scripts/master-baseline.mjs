import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// Pin the complete 2.2.0 import graph. Neither CLI arguments nor replay files
// select a Git revision or supply code. Verification doesn't load the old AI.
export const baseline = '831df9446363e74590ebd2b7adf803d5b4c3d9b2'
// A local depth probe can instrument the pinned master.ts in memory before
// import. Normal matches use the original, unmodified chooseAction entry.
export async function previousMaster(instrumentDepth) {
  const dir = mkdtempSync(join(tmpdir(), 'mist-master-'))
  try {
    writeFileSync(join(dir, 'package.json'), '{"type":"module"}')
    for (const file of ['ai.ts', 'duel.ts', 'hard.ts', 'master.ts', 'master-eval.ts', 'rules.ts', 'search.ts']) {
      const code = execFileSync('git', ['--no-replace-objects', 'show', baseline + ':src/game/' + file], {
        encoding: 'utf8',
      })
      writeFileSync(join(dir, file), instrumentDepth && file === 'master.ts' ? instrumentDepth(code) : code)
    }
    if (instrumentDepth) return (await import(pathToFileURL(join(dir, 'master.ts')).href)).chooseMaster
    return (await import(pathToFileURL(join(dir, 'ai.ts')).href)).chooseAction
  } finally {
    rmSync(dir, { recursive: true })
  }
}
