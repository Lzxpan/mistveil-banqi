import { useState } from 'react'
import { Check } from 'lucide-react'
import { avatarUrl, defaults, people, type Avatar } from '../appearance.ts'
import { AVATAR_IDS } from '../protocol.ts'
import './profile.css'

const readyKey = 'mist-profile-ready'
const previousKeys = ['nickname','appearance-v1','preferences','game-v1','scores-v1','level']

// Read before useSaved writes defaults. A returning player already has an identity
// or preferences, even if this tab never entered a match.
export function needsProfile() {
  try {
    if (localStorage.getItem(readyKey) === '1' ||
        previousKeys.some(key => localStorage.getItem('mist-' + key) !== null)) return false
  } catch { /* A private window may still allow session storage. */ }
  try {
    return sessionStorage.getItem(readyKey) !== '1' && sessionStorage.getItem('mist-entered') !== '1' &&
      !sessionStorage.getItem('mist-practice-v2')
  } catch { return true }
}

export function profileReady() {
  try { localStorage.setItem(readyKey, '1') }
  catch {
    try { sessionStorage.setItem(readyKey, '1') } catch { /* In-memory play still works. */ }
  }
}

const limit = (value: string) => Array.from(value).slice(0,12).join('')
const clean = (value: string) => limit(value.replace(/[\p{Cc}\p{Cf}]/gu, '').trim().replace(/\s+/gu, ' ')) || '棋友'

export function Profile({initial, name, avatarId, onSave}: {
  initial: boolean, name: string, avatarId: Avatar, onSave: (name: string, avatarId: Avatar) => void
}) {
  const [draft,setDraft] = useState(name)
  const [selected,select] = useState(avatarId)
  return <form className="profile" onSubmit={e => { e.preventDefault(); onSave(clean(draft),selected) }}>
    <div className="profile-identity">
      <img src={avatarUrl(selected)} alt=""/>
      <label>
        你的暱稱<small aria-hidden="true">{Array.from(draft).length} / 12</small>
        <input autoComplete="nickname" aria-label="你的暱稱" placeholder="棋友" value={draft}
          onChange={e => setDraft(e.nativeEvent instanceof InputEvent && e.nativeEvent.isComposing
            ? e.target.value : limit(e.target.value))}
          onCompositionEnd={e => setDraft(limit(e.currentTarget.value))}/>
      </label>
    </div>
    <div className="profile-portraits" role="group" aria-label="選擇頭像">
      <span>選擇頭像</span>
      {AVATAR_IDS.map(id => <button key={id} type="button" aria-pressed={selected === id} onClick={() => select(id)}>
        <img src={avatarUrl(id)} alt=""/>
        {selected === id && <Check aria-hidden="true" strokeWidth={3}/>}
        {id === 'player' ? '棋友' : people[id][0]}
      </button>)}
    </div>
    <div className="profile-actions">
      <span>線上對手可見暱稱與頭像</span>
      {initial && <button type="button" className="secondary" onClick={() => onSave('棋友',defaults.avatarId)}>略過</button>}
      <button type="submit" className="primary">{initial ? '確認進入' : '儲存變更'}</button>
    </div>
  </form>
}
