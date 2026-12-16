import { Check } from 'lucide-react'
import { playSound } from '../audio.ts'
import { isLegacy, isPiece, type Game, type Variant } from '../game/rules.ts'
import { position, sideName, spells } from '../game/table.ts'
import type { winningSealThreats } from '../game/threats.ts'

export const variants = { seals: '奪印之戰', classic: '經典暗棋' }
export function VariantPicker({ value, change, disabled, label = '選擇玩法' }: {
  value: Variant, change: (v: Variant) => void, disabled?: boolean, label?: string,
}) {
  return <div className="variant-picker" role="group" aria-label={label}>
    {(['seals', 'classic'] as const).map(key =>
      <button type="button" key={key} aria-pressed={value === key} disabled={disabled}
        onClick={() => { if (key !== value) { playSound('select'); change(key) } }}>
        {value === key && <Check aria-hidden="true"/>}{variants[key]}
      </button>)}
  </div>
}

export type Threat = ReturnType<typeof winningSealThreats>[number]

export function ThreatList({ game, lines, selected, choose }: {
  game: Game, lines: Threat[], selected?: Threat, choose: (line: Threat) => void,
}) {
  const title = isLegacy(game) ? '第三印威脅' : '第五印威脅'
  return <div id="threat-list" className="threat-list" role="region" aria-label={title}>
    <strong>{lines.length ? title + ' · ' + lines.length : '目前沒有可直接奪印的走法'}</strong>
    {lines.length > 0 && <div className="threat-lines">
      {lines.map(line => {
        const piece = game.board[line.from]
        if (!isPiece(piece)) return null
        const via = line.skill ? spells[line.skill].title : isPiece(game.board[line.to]) ? '吃子' : '走棋'
        return <button key={[line.from, line.to, via].join('-')} aria-pressed={selected === line}
          onClick={() => { playSound('preview'); choose(line) }}>
          對手{sideName(piece)} {position(line.from)} → {position(line.to)}，{via}可奪印
        </button>
      })}
    </div>}
    <small>只列明子與可用棋術。{game.board.includes('hidden') && '翻棋後可能有新威脅。'}</small>
  </div>
}
