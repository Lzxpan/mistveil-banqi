import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import {
  Palette, BookOpen, House, Check, ChevronDown, Clock3, Flag, Handshake, LogOut, MessageCircle, Music2, Music4,
  RotateCcw, ScrollText, Settings as Gear, Swords, Users, Volume2, VolumeX,
} from 'lucide-react'
import { createMatch, isPiece, winScore, isLegacy, skillTargets, targets, type Action, type Game, type Seat, type Skill, type Variant } from './game/rules.ts'
import { firstSealFlip, formatMove, levelIds, levels, opposite, position, skillIds, spells, useComputer, useSaved } from './game/table.ts'
import { winningSealThreats } from './game/threats.ts'
import { ThreatList, VariantPicker, variants } from './ui/Variants.tsx'
import { playSound, setAudio, unlockAudio } from './audio.ts'
import { turnIndex } from './protocol.ts'
import { useRoom } from './useRoom.ts'
import { useWorkshopPresence } from './workshop.ts'
import { Cover, PhoneTools, RotationHint, tabFlag, flagTab } from './ui/Cover.tsx'
import { Profile, needsProfile, profileReady } from './ui/Profile.tsx'
import { canSpeak, portraitUrl, SpeakingPortrait, useMaster } from './ui/Master.tsx'
import { quote } from './game/cast.ts'
import { useFirstTurn } from './ui/FirstTurn.tsx'
import { DifficultyPicker, FloatNote, LastMove, LossTray, SealScore, ThreatButton } from './ui/Hud.tsx'
import { usePhoneScreen } from './ui/screen.ts'
import { resultText, resultTitle } from './game/review.ts'
import { ResultSummary } from './ui/Review.tsx'
import { Board } from './ui/Board.tsx'
import { HistoryButton, WalletPanel } from './WalletPanel'
import rating15 from './tw-rating-15.jpg?inline'
import { inApp,balance,accountProblem,rememberPrefs } from './account'
import { DiceStage } from './ui/Dice.tsx'
import { Chat, ChatButton, Opening } from './ui/Online.tsx'
import { defaults, HistoryPanel, Lobby, Modal, Rules, Settings, SpellIcon } from './ui/Panels.tsx'

import { readAppearance, saveAppearance, PieceTheme, character, avatar, people, sceneUrl, avatarUrl, type Appearance } from './appearance.ts'
import { Atelier } from './ui/Atelier.tsx'

type Panel = 'profile' | 'propose' | 'atelier' | 'rules' | 'prefs' | 'lobby' | 'difficulty' | 'history' | 'restart' | 'resign' | 'leave' | 'end' | 'draw' | 'skillInfo' | 'previous' | 'switch' | 'more'
const titles: Record<Panel, string> = {
  profile: '棋手身分', propose: '提議和棋', atelier: '造型與角色', more: '更多', rules: '玩法說明', prefs: '對局設定', lobby: '線上對戰', difficulty: '電腦難度', switch: '切換玩法',
  history: '對局棋譜', previous: '對局棋譜', skillInfo: '對手棋術', restart: '重新開局', resign: '認輸', leave: '離開房間', end: '對局結束', draw: '對手提和',
}
const levelInfo = {
  easy: '熟悉翻棋與棋術', normal: '兼顧吃子與奪印', hard: '推演搶印與反制，最久約 5 秒',
  master: '只用公開資訊推演奪印攻防，最久約 5 秒',
}
const classicLevels = {
  easy: '熟悉棋子走吃', normal: '判斷交換與子力', hard: '推演交換與殘局，最久約 5 秒',
  master: '只用公開資訊推演殘局，最久約 5 秒',
}
// Never show a suspended local game to the player during the online roll.
const coveredBoards = {
  seals: createMatch(0, () => 0).game,
  classic: createMatch(0, () => 0, 'classic').game,
}

function Timer({ until, offset }: { until: number, offset: number }) {
  const read = () => Math.max(0, Math.ceil((until - (Date.now() + offset)) / 1000))
  const [time, set] = useState(read)
  useEffect(() => {
    set(read())
    const timer = window.setInterval(() => set(read()), 250)
    return () => window.clearInterval(timer)
  }, [until, offset])
  return <span className={'clock' + (time <= 5 ? ' urgent critical' : time <= 10 ? ' urgent' : '')}><Clock3/>{time}s</span>
}
const sparks = Array.from({ length: 35 }, (_, i) => ({
  left: (i * 71.35 % 100) + '%', top: (92 - (i * 23.46 % 69)) + '%',
  animationDelay: (-i * 0.87) + 's', animationDuration: (5 + i % 6) + 's',
} as CSSProperties))

export default function App() {
  const invitation = new URLSearchParams(location.search).get('room')?.trim().toUpperCase().slice(0, 6) ?? ''
  const [notice, setNotice] = useState('')
  const noticeTimer = useRef(0)
  const untilClaim = useRef(false)
  const notify = useCallback((message: string, sealTip = false) => {
    untilClaim.current = sealTip
    setNotice(message)
    clearTimeout(noticeTimer.current)
    noticeTimer.current = window.setTimeout(() => setNotice(''), 4000)
  }, [])
  const net = useRoom(notify)
  const { room, send, leave, reconnecting, connecting, clockOffset } = net
  const [home, setHome] = useState(() => !invitation && !connecting && !tabFlag('entered'))
  const [firstVisit, setFirstVisit] = useState(() => !connecting && !document.documentElement.dataset.preview && needsProfile())
  const [savedName, setNickname] = useSaved('nickname', '')
  const nickname = typeof savedName === 'string' ? savedName : ''
  const [savedPrefs, setPrefs] = useSaved('preferences', defaults)
  // Before A3 there was no switch, but the app still saved voice=false.
  const prefs = useMemo(() => ({
    ...defaults, ...savedPrefs,
    voice: savedPrefs.voiceConfigured ? savedPrefs.voice : defaults.voice,
    voiceConfigured: true,
  }), [savedPrefs])
  useEffect(() => { if (!savedPrefs.voiceConfigured) setPrefs(prefs) }, [savedPrefs.voiceConfigured, prefs, setPrefs])
  const screen = usePhoneScreen(prefs.autoFullscreen, notify)
  const [inspection, inspect] = useState<{ game: Game, index: number } | null>(null)
  const [explained, explain] = useState<Skill>('double')
  const [panel, setPanel] = useState<Panel | null>(firstVisit ? 'profile' : invitation || connecting ? 'lobby' :
    home && document.documentElement.dataset.preview === 'atelier' ? 'atelier' : null)
  const [appearance, setAppearance] = useState(readAppearance)
  useEffect(()=>{if(inApp && !firstVisit)rememberPrefs()},[firstVisit,savedName,appearance,savedPrefs])
  useEffect(() => {
    const refresh = (e: StorageEvent) => { if (e.key === 'mist-appearance-v1') setAppearance(readAppearance()) }
    window.addEventListener('storage',refresh)
    return () => window.removeEventListener('storage',refresh)
  }, [])
  function applyAppearance(value: Appearance) {
    const saved = saveAppearance(value)
    setAppearance(value)
    close()
    if (!saved) notify('本次已套用，瀏覽器無法儲存造型設定')
  }
  const [chosen, select] = useState<number | null>(null)
  const [skill, cast] = useState<Skill | null>(null)
  const [hint, setHint] = useState<Skill | null>(null)
  const online = !!room?.game
  const paired = !!room && room.round > 0
  const throwing = paired && !online && !!room?.dice
  const choosing = paired && !online && !throwing
  const inRoom = online || throwing
  const [chatVisible, showChat] = useState(false)
  const [readThrough, markRead] = useState(0)
  const newest = room?.chat?.at(-1)?.id ?? 0
  const unread = room?.chat?.filter(m => m.seat !== room.seat && m.id > readThrough).length ?? 0
  const chatButton = <ChatButton unread={unread} open={() => showChat(true)}/>
  useEffect(() => {
    showChat(false)
    markRead(0)
  }, [room?.code, room?.round])
  useEffect(() => { if (chatVisible) markRead(newest) }, [chatVisible, newest])
  // Only announce live deliveries, never old chat from a reconnect snapshot.
  const [preview, setPreview] = useState<{ id: number, text: string }>()
  useEffect(() => {
    const msg = net.liveChat
    if (msg && room && msg.seat !== room.seat && !panel && !chatVisible && !screen.portrait) {
      setPreview({ id: msg.id, text: room.players[msg.seat]!.name + '「' + msg.text + '」' })
    }
  }, [net.liveChat])
  useEffect(() => {
    if (preview) {
      const timer = window.setTimeout(() => setPreview(undefined), 4000)
      return () => window.clearTimeout(timer)
    }
  }, [preview])
  useEffect(() => { setPreview(undefined) }, [room?.code, room?.round, chatVisible, panel, screen.portrait])
  const onCover = home && !paired
  useEffect(() => {
    if (!onCover) flagTab('entered')
    if (paired) setHome(false)
  }, [onCover, paired])
  const cpu = useComputer(!screen.portrait && !onCover && !room && !panel && !connecting)
  const { level, nextLevel, recordOnline } = cpu
  const canContinue = !cpu.game.result && (!cpu.opening || !!cpu.dice?.rolls[0])
  const locked = !cpu.practice && (!cpu.opening || !!cpu.dice?.rolls[0])
  const selectedLevel = locked ? nextLevel : level
  const soloTable = !room && !connecting && panel !== 'lobby'
  const conflict = cpu.conflict && soloTable
  const localReady = cpu.ready && !cpu.busy && !cpu.conflict
  const seat = inRoom ? room!.seat : 0
  const rival = opposite(seat)
  const variant: Variant = (paired ? room!.variant : cpu.game.variant) ?? 'seals'
  const classic = variant === 'classic'
  useEffect(() => { document.title = onCover ? '霧隱暗棋 · Mistveil Banqi' : '霧隱暗棋 · ' + variants[variant] }, [variant, onCover])
  const game = paired ? room!.game ?? coveredBoards[variant] : cpu.game
  const dice = paired ? room!.dice : cpu.dice
  const opening = throwing || (!paired && cpu.opening)
  const { board, history, sides, scores, result } = game
  const playing = online ? !reconnecting : soloTable && cpu.ready && !conflict && canContinue
  useWorkshopPresence(!inApp && !onCover && !firstVisit && !result && playing)
  const turnNumber = turnIndex(game)
  const lastSkip = game.skips?.at(-1)
  const skipped = lastSkip?.ply === history.length ? lastSkip.seat : null
  const id = inRoom ? room!.code + '/' + room!.round + '/' + seat : String(cpu.id)
  const talking = !screen.portrait && !paired && !room && !connecting && !onCover && !conflict && cpu.ready
  const [tracing, setTracing] = useState(false)
  const firstTurn = useFirstTurn({
    id: paired ? room!.code + '/' + room!.round + '/' + room!.seat : cpu.id,
    online: paired, seat, game, preparing: opening || choosing,
    active: paired ? !reconnecting : talking && !panel && cpu.visible, portrait: screen.portrait,
    motion: prefs.motion, onComputerShown: cpu.onTurnShown, onTracing: setTracing,
  })
  const identityLocked = paired ? !!room?.game || !!room?.dice?.rolls.some(Boolean) : canContinue || !!cpu.game.result
  const opponentId = identityLocked && !paired ? character(cpu.opponentId) : appearance.opponentId
  const avatarId = identityLocked && !paired ? avatar(cpu.avatarId) : appearance.avatarId
  const opponentName = people[opponentId][0]
  const master = useMaster(id, game, opening, talking && (!panel || panel === 'end'), prefs, opponentId)
  const thinking = !paired && !opening && !result && (level === 'hard' || level === 'master') && game.turn === 1
  const previous = useRef({ id, turnNumber, inRoom })
  const returningToSolo = !inRoom && previous.current.inRoom
  const threat = !classic && !opening && !result && scores[rival] === winScore(game) - 1
  const lines = useMemo(() => threat ? winningSealThreats(game, rival) : [], [threat, game, rival])
  // A restored position may have the same ply but a different seal.
  const inspecting = threat && inspection?.game === game
  const showThreats = inspecting && inspection.index === -1
  const selectedThreat = inspecting ? lines[Math.max(0, inspection.index)] : undefined
  const otherVariant = classic ? 'seals' : 'classic'
  const onlineResult = !online || !result ? null : result.winner == null ? 'draw' : result.winner === seat ? 'win' : 'lose'
  useEffect(() => {
    if (onlineResult && cpu.ready) recordOnline(id, onlineResult, variant, isLegacy(game))
  }, [onlineResult, cpu.ready, recordOnline, id, variant])
  const myTurn = !screen.portrait && !opening && !choosing && !result && game.turn === seat && !reconnecting && (online || localReady)
  const opponent = room?.players[rival]
  const me = room?.players[seat]
  const last = history.at(-1)
  const fixedLast = !classic && !isLegacy(game) && !opening && last
  const conclusion = result ? resultTitle(result, seat) : ''
  const [reviewStart, setReviewStart] = useState<number>()
  const reviewingResult = !!result && !onCover && (panel === 'history' || panel === 'previous')
  function reviewAt(ply?: number) {
    setReviewStart(ply)
    setPanel('history')
  }
  const cancel = () => { select(null); cast(null); setHint(null) }
  function saveProfile(name: string, avatarId: Appearance['avatarId']) {
    setNickname(name)
    const value = { ...appearance, avatarId }
    const saved = saveAppearance(value)
    setAppearance(value)
    profileReady()
    setFirstVisit(false)
    setPanel(firstVisit ? (invitation ? 'lobby' : null) : 'prefs')
    if (!saved) notify('本次已套用，瀏覽器無法儲存身分設定')
    else if (paired) notify('新暱稱會在下次入房時使用。已擲骰的對局下局才更換頭像')
    else if (canContinue && avatarId !== appearance.avatarId) notify('新頭像將於下局使用')
  }
  const close = () => {
    if (reviewingResult) { setPanel('end'); return }
    if (panel === 'profile') {
      if (firstVisit) saveProfile('棋友', 'player')
      else setPanel('prefs')
      return
    }
    if (panel === 'lobby') {
      if (!room?.game) leave()
      if (invitation) window.history.replaceState(null, '', location.pathname)
    }
    if (panel === 'draw') online ? send({ type: 'decline' }) : cpu.declineDraw()
    setPanel(null)
    setNotice('')
  }
  useEffect(() => {
    document.addEventListener('pointerdown', unlockAudio)
    document.addEventListener('keydown', unlockAudio)
    return () => {
      document.removeEventListener('pointerdown', unlockAudio)
      document.removeEventListener('keydown', unlockAudio)
    }
  }, [])
  useEffect(() => { setAudio(prefs.sound, prefs.music, prefs.track, prefs.sfxLevel, prefs.musicLevel) }, [prefs])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.key !== 'Escape' || panel || chatVisible) return
      if (inApp && !home) e.preventDefault()
      if (inspecting) inspect(null)
      else cancel()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [panel, chatVisible, inspecting])
  useEffect(() => {
    showChat(false)
    if (choosing) {
      setPanel('lobby')
      if (invitation) window.history.replaceState(null, '', location.pathname)
    } else if (inRoom) {
      setPanel(null)
      if (invitation) window.history.replaceState(null, '', location.pathname)
      if (online && !turnNumber) playSound('start')
    } else if (returningToSolo && panel !== 'lobby' && panel !== 'profile') {
      // A room may expire while a confirmation dialog is still open.
      if (result) backToCover()
      setPanel(null)
    }
  }, [online, id, choosing, inRoom])
  const previousOpening = useRef(opening)
  useEffect(() => {
    if (previousOpening.current && !opening && !room && !history.length && cpu.dice) playSound('start')
    previousOpening.current = opening
  }, [opening, room, history.length, cpu.dice])
  const justMoved = previous.current.id === id && turnNumber > previous.current.turnNumber
  const soloDraw = soloTable && !onCover && !opening && !result && localReady && cpu.drawOffer &&
    !tracing && (!panel || panel === 'draw')
  useEffect(() => {
    if (soloDraw) {
      // Let the new move mount its trace. An early reply clears the offer.
      const timer = window.setTimeout(() => setPanel('draw'), 0)
      return () => window.clearTimeout(timer)
    }
    if (room?.drawOffer === rival && online) { showChat(false); setPanel('draw') }
    else setPanel(p => p === 'draw' ? null : p)
  }, [room?.drawOffer, rival, online, soloDraw])
  useEffect(() => {
    cancel()
    inspect(null)
    let timer: number | undefined
    if (justMoved && room && skipped != null && !result) {
      const count = room.timeouts[skipped]
      const who = skipped === seat ? '我方' : '對手'
      notify(who + '逾時，讓過一手（' + count + '/3）' + (count === 2 ? '。下次再逾時即判負' : ''))
      playSound('turn')
    } else if (last && justMoved && skipped == null) {
      const a = last.action
      playSound(last.claimed != null ? 'seal' : a.type === 'flip' ? (last.secondPiece ? 'double' : 'flip')
        : a.skill ?? (last.captured ? 'capture' : 'move'))
      const flipped = firstSealFlip(game, seat)
      if (last.claimed != null && untilClaim.current) setNotice('')
      if (flipped.length) notify(flipped.map(position).join('、') + ' 已翻開，尚未奪印。要從別格走入', true)
      if (threat && last.seat === rival && last.claimed != null) {
        if (isLegacy(game)) notify('對手再奪一印即勝，' + (lines.length ? '有 ' + lines.length + ' 種直接奪印的走法' : '目前無法直接奪印'))
        timer = window.setTimeout(() => playSound('threat'), 340)
      } else if (online && last.seat === rival && !result) {
        timer = window.setTimeout(() => playSound('turn'), 320)
      }
    }
    previous.current = { id, turnNumber, inRoom }
    return () => window.clearTimeout(timer)
  }, [id, turnNumber])
  // Derive the presentation from the active table, including asynchronous
  // loads. Record delivery only after the timer fires, never when it is armed.
  const lastSummary = useRef<string | null>(null)
  const showResult = !!result && !onCover && !screen.portrait && !conflict && !firstVisit && !tracing &&
    panel !== 'end' && !(reviewingResult && lastSummary.current === id) &&
    (online || (soloTable && localReady && !returningToSolo))
  useEffect(() => {
    if (!showResult || !result) return
    cancel()
    const delay = !justMoved ? 0 : prefs.motion ? 650 : 60
    const timer = window.setTimeout(() => {
      showChat(false)
      setPanel('end')
      if (lastSummary.current !== id) {
        lastSummary.current = id
        playSound(result.winner == null ? 'draw' : result.winner === seat ? 'win' : 'lose')
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [id, showResult])
  const available = (at: number, mode: Skill | null): number[] => {
    if (mode === 'double') return board.flatMap((c, i) => c === 'hidden' && i !== at ? [i] : [])
    return mode ? skillTargets(game, at, mode) : targets(board, at)
  }
  function sourcesFor(mode: Skill) {
    if (mode === 'double') return board.flatMap((c, i) => c === 'hidden' ? [i] : [])
    return board.flatMap((_, i) => available(i, mode).length ? [i] : [])
  }
  const options = useMemo(() => chosen != null ? available(chosen, skill) : [], [game, chosen, skill])
  const sources = useMemo(() => skill && chosen == null ? sourcesFor(skill) : [], [game, chosen, skill])
  function toggleSkill(mode: Skill) {
    if (!myTurn || classic) return
    if (skill === mode) { cancel(); return }
    if (!sides[seat]) { notify('先翻開一枚暗棋定色，下一手即可施術'); return }
    const valid = sourcesFor(mode)
    if (valid.length < (mode === 'double' ? 2 : 1)) {
      notify(mode === 'double' ? '需要兩枚尚未翻開的暗子' : mode === 'swap' ? '需要己方明子與一枚暗子' : '目前沒有可斜走的己方棋子')
      return
    }
    const from = mode !== 'double' && chosen != null && isPiece(board[chosen]) ? chosen : null
    if (from != null && !valid.includes(from)) {
      notify(position(from) + ' 無法使用' + spells[mode].title + '，請改選亮起的明子')
      select(null)
    } else {
      setNotice('')
      select(from)
    }
    setHint(null)
    cast(mode)
    playSound('select')
  }
  function play(action: Action) {
    cancel()
    setNotice('')
    if (online) send({ type: 'play', action, round: room!.round, ply: turnNumber })
    else cpu.play(action)
  }
  function clickCell(i: number) {
    if (!myTurn) return
    const cell = board[i]
    setNotice('')
    if (chosen === i) { select(null); return }
    if (chosen != null && options.includes(i)) {
      if (skill === 'double') play({ type: 'flip', at: chosen, second: i })
      else play({ type: 'move', from: chosen, to: i, ...(skill ? { skill } : {}) })
    } else if (skill === 'double' && cell === 'hidden') {
      select(i)
      playSound('select')
    } else if (skill !== 'double' && isPiece(cell) && cell.side === sides[seat]) {
      if (skill && !available(i, skill).length) { notify('這枚棋子目前無法使用' + spells[skill].title); return }
      select(i)
      playSound('select')
    } else if (!skill && cell === 'hidden' && chosen == null) {
      play({ type: 'flip', at: i })
    } else if (skill) {
      notify(skill === 'double' ? '請選擇暗子' : chosen == null ? '請選擇亮起的己方明子' : skill === 'swap' ? '請選擇要交換的暗子' : '請選擇斜向落點')
    } else if (chosen != null) {
      select(null)
      if (cell === 'hidden') notify('已取消選子，再點暗子即可翻開')
      else if (cell) notify('這一步無法吃子')
    } else if (cell) notify('請選擇己方明子或翻開暗子')
  }
  const status = result ? conclusion : reconnecting ? '重新連線中' : opening ? '擲骰定先手' :
    game.turn === seat ? '你的回合' : online ? '對手回合' : '電腦回合'
  const turn = <div className={'turn' + (!opening && game.turn === seat ? ' mine' : '')} role="status">{status}</div>
  function talk() {
    inspect(null)
    master.choose()
  }
  function message() {
    if (result) return resultText(result, seat, game)
    if (reconnecting) return '正在恢復棋局…'
    if (opening) return '各擲兩顆骰子，總點數高者先手'
    if (skill === 'double') return chosen == null ? '選擇第一枚暗子' : '再選一枚暗子，同時翻開'
    if (skill) return chosen == null ? '請選擇己方明子' :
      '已選 ' + position(chosen) + (skill === 'swap' ? '，請選暗子換位' : '，請選斜向落點')
    if (chosen != null) return options.length ? '選擇落點，或再點一次取消' : classic ? '無法直接移動，請重新選子' : '無法直接移動，可施術或重新選子'
    if (hint && myTurn) return spells[hint].title + ' · ' + spells[hint].sub + '，每局限用一次'
    if (thinking && !screen.phone) return opponentName + '沉思中…' + (last && !fixedLast ? ' · ' + formatMove(last) : '')
    if (!last) return myTurn ? '翻開任一枚暗棋，決定陣營' : '等待對手翻棋定色'
    if (fixedLast) return ''
    if (last.seat !== seat || !myTurn) return (last.seat === seat ? '我方' : '對手') + ' · ' + formatMove(last)
    return '選擇己方明子，或翻開暗棋'
  }
  function player(s: Seat) {
    const self = seat === s
    const name = inRoom ? room!.players[s]!.name : self ? (nickname.trim() || '棋友') + (cpu.practice ? ' · 練習' : '') : opponentName
    const portraitId = inRoom ? avatar(room!.players[s]!.avatarId) : self ? avatarId : opponentId
    const mood = !self && soloTable ? master.mood : 'neutral'
    // Keep the approved portrait behind the expression while its image loads.
    const base = 'url("' + avatarUrl(portraitId) + '")'
    const image = mood === 'neutral' ? base : 'url("' + portraitUrl(portraitId, mood) + '"),' + base
    const face = <i data-mood={mood} style={{ backgroundImage:image, backgroundSize:'cover', backgroundPosition:'center' }}/>
    const side = sides[s]
    const turnHere = result ? s === (result.winner ?? seat) : opening || reconnecting ? !self : s === game.turn
    const strikes = online && !result ? room!.timeouts[s] : 0
    const canTalk = !self && soloTable && canSpeak(prefs)
    const talkLabel = '與' + name + '交談'
    return <div className={'player' + (self ? ' self' : '') + (self && !paired && cpu.practice ? ' practicing' : '') + (game.turn === s && !result && !opening ? ' active' : '')}>
      {turnHere && turn}
      {canTalk ? <button className={'portrait sage' + (thinking ? ' thinking' : '')} aria-label={talkLabel}
        title={talkLabel} onClick={talk}>{face}<MessageCircle aria-hidden="true"/></button>
        : <span className="portrait">{face}</span>}
      <div className="identity">
        <div className="who">
          <strong title={name} data-long={Array.from(name).length > 6}>{canTalk ? <button className="sage-name" onClick={talk}>{name}</button> : name}</strong>
          {!self && soloTable && <button className={'level tier ' + level} aria-label={'電腦難度 ' + levels[level]} onClick={() => setPanel('difficulty')}>
            <i aria-hidden="true">{'◆'.repeat(levelIds.indexOf(level) + 1)}</i>{levels[level]}<ChevronDown/>
          </button>}
          {!self && soloTable && locked && level !== nextLevel && <small className="queued">下局{levels[nextLevel]}</small>}
          {side ? <span className={'camp ' + side}>{side === 'red' ? '紅方' : '黑方'}</span>
            : !opening && !turnNumber && game.turn === s && <span className="camp">先手</span>}
          {strikes > 0 && <span className="timeout-count" data-strikes={strikes}>逾時{strikes}/3</span>}
        </div>
        {classic ? <span className="material">{side ? '餘子 ' + (16 - history.filter(m => m.captured?.side === side).length) : '尚未定色'}</span> :
        <SealScore game={game} seat={s} explain={() => setPanel('rules')}/>}
        {!self && !opening && !classic && <div className="rival-skills" role="group" aria-label="對手棋術">
          {skillIds.map(s => {
            const used = game.used[rival].includes(s)
            const label = '對手' + spells[s].title + (used ? '，已用' : '，未用')
            return <button key={s} data-skill={s} className={used ? 'spent' : ''} aria-label={label + '，查看說明'}
              title={label + ' · ' + spells[s].info} onClick={() => { explain(s); setPanel('skillInfo') }}>
              <SpellIcon skill={s}/><span>{spells[s].title}</span>{used && <small>已用</small>}
            </button>
          })}
        </div>}
      </div>
    </div>
  }
  function resolveConflict(practice: boolean) {
    if (onCover) enter()
    cancel()
    setPanel(null)
    setNotice('')
    if (practice) cpu.keepPractice()
    else cpu.loadLatest()
  }
  function switchVariant(next: Variant) {
    if (paired || !localReady || next === variant) return
    if (!result && (!opening || dice?.rolls[0])) { setPanel('switch'); return }
    cancel()
    cpu.restart(next)
    setPanel(null)
  }
  function enter() {
    flagTab('entered')
    setHome(false)
    setPanel(null)
    setNotice('')
  }
  function startSolo() {
    if(inApp && !canContinue && balance<100){accountProblem(Error('開局需要 100 點，請先補點。'));return}
    if (canContinue) { setPanel('restart'); return }
    if (cpu.game.result) cpu.restart()
    enter()
  }
  function backToCover() {
    cancel()
    inspect(null)
    setPanel(null)
    setHome(true)
    setNotice('')
    try { sessionStorage.removeItem('mist-entered') } catch { /* optional */ }
  }
  function finishToHome() {
    if (online) leave()
    backToCover()
  }
  function restart() {
    cancel()
    if (online) send({ type: 'rematch' })
    else { cpu.restart(); enter() }
  }
  function exitRoom() {
    if (online && !result) { setPanel('leave'); return }
    leave()
    setPanel(null)
  }
  function returnToLobby() {
    leave()
    setPanel('lobby')
  }
  function matchAgain() {
    leave()
    setPanel('lobby')
    send({ type: 'match', name: nickname, variant })
  }
  function confirm() {
    if (panel === 'restart') return restart()
    if (panel === 'leave') {
      if (online && !result) recordOnline(id, 'lose', variant, isLegacy(game))
      leave()
    }
    if (panel === 'resign') online ? send({ type: 'resign' }) : cpu.resign()
    if (panel === 'draw') online ? send({ type: 'accept' }) : cpu.acceptDraw()
    if (panel === 'propose' && !cpu.offerDraw()) notify(opponentName + '婉拒提和，請繼續行棋。')
    setPanel(null)
  }
  const upperActions = <>
    {opening && !paired && cpu.previous && <button onClick={() => setPanel('previous')}><ScrollText/>上一局棋譜</button>}
    {!opening && <button onClick={() => reviewAt()}><ScrollText/>棋譜</button>}
    {throwing ? <button aria-label="離開並回大廳" onClick={returnToLobby}><LogOut/>離房</button>
      : online ? <button onClick={exitRoom}><LogOut/>離房</button>
      : !opening && <button onClick={() => setPanel('restart')}><RotateCcw/>重開</button>}
  </>
  const lowerActions = !opening && !result && <>
    {!online && <button disabled={!myTurn || cpu.drawCooldown > 0} onClick={() => setPanel('propose')}>
      <Handshake/>{!myTurn ? '我方回合可提和' : cpu.drawCooldown > 0 ? cpu.drawCooldown + ' 手後可提和' : '提和'}
    </button>}
    {online && <button disabled={room!.drawOffer != null} onClick={() => {
      setPanel(null)
      send({ type: 'draw' })
    }}><Handshake/>{room!.drawOffer === seat ? '已提和' : '提和'}</button>}
    <button onClick={() => setPanel('resign')}><Flag/>認輸</button>
  </>
  const toggleMusic = () => setPrefs({ ...prefs, music: !prefs.music })
  const outfitButton = <button className="open-atelier" aria-label="造型與角色" onClick={() => setPanel('atelier')}><Palette/><span>造型</span></button>
  const tools = <>
    <button onClick={() => setPanel('atelier')}><Palette/>造型與角色</button>
    <button onClick={() => setPanel('rules')} aria-label="玩法說明"><BookOpen/><span>玩法說明</span></button>
    <i/>
    <button className="icon music-switch" aria-pressed={prefs.music} aria-label={prefs.music ? '關閉配樂' : '開啟配樂'}
      title={prefs.music ? '關閉配樂' : '開啟配樂'} onClick={toggleMusic}>
      {prefs.music ? <Music4/> : <Music2/>}<span>{prefs.music ? '關閉配樂' : '開啟配樂'}</span>
    </button>
    <button className="icon" aria-label={prefs.sound ? '關閉音效' : '開啟音效'} onClick={() => setPrefs({ ...prefs, sound: !prefs.sound })}>
      {prefs.sound ? <Volume2/> : <VolumeX/>}<span>{prefs.sound ? '關閉音效' : '開啟音效'}</span>
    </button>
    <button className="icon" aria-label="對局設定" onClick={() => setPanel('prefs')}><Gear/><span>對局設定</span></button>
  </>
  const localNote = !paired && (cpu.practice || cpu.legacy || locked && level !== nextLevel)
  const progressNote = localNote && <div className="goal local-note" role="status">
        {cpu.practice ? <><b>練習局 · 僅本分頁，不計戰績</b>
          <button className="level" disabled={cpu.busy} onClick={() => resolveConflict(false)}>返回正式對局</button></> :
          <>{cpu.legacy && <span>舊版對局 · 未分級</span>}本局 {levels[level]}<b>下局 {levels[nextLevel]}</b></>}
      </div>
  function renderPanel() {
    switch (panel) {
      case 'profile': return <Profile initial={firstVisit} name={nickname} avatarId={appearance.avatarId} onSave={saveProfile}/>
      case 'atelier': return <Atelier value={appearance} locked={identityLocked} online={paired} volume={canSpeak(prefs) ? prefs.voiceLevel : 0}
        apply={applyAppearance}/>
      case 'more': return <>
        {progressNote}
        {inRoom && <p className="center">{room!.mode === 'private' ? '房號 ' + room!.code : '快速配對'} · 第 {room!.round} 局
          {room!.deadline && <>　<Timer until={room!.deadline} offset={clockOffset}/></>}</p>}
        <div className="more-list">
          {!inRoom && <>
            <button onClick={() => setPanel('difficulty')}><Swords/>電腦對戰</button>
            <button onClick={() => setPanel('lobby')}><Users/>線上對戰</button>
          </>}
          {upperActions}{lowerActions}{tools}
          {!inRoom && <button onClick={backToCover}><House/>回到封面</button>}
        </div>
      </>
      case 'lobby': return choosing && room
        ? <Opening key={room.code + room.round} net={{ ...net, room }} chat={chatButton} exit={leave}/>
        : <Lobby name={nickname} setName={setNickname} net={net} invite={invitation} initial={variant} resume={canContinue}
            playSolo={localReady ? next => {
              if (invitation) window.history.replaceState(null, '', location.pathname)
              if (!canContinue && (cpu.game.result || variant !== next)) cpu.restart(next)
              enter()
            } : undefined}/>
      case 'rules': return <Rules legacy={isLegacy(game)} variant={variant} online={paired}/>
      case 'prefs': return <>{onCover && !inApp && <HistoryButton/>}<Settings editProfile={() => setPanel('profile')} dualStats={cpu.dualStats} legacy={isLegacy(game)} opponentId={onCover ? appearance.opponentId : opponentId}
        prefs={prefs} update={setPrefs} stats={cpu.stats} classicStats={cpu.classicStats} variant={variant} online={!!room || connecting}/></>
      case 'skillInfo': return <div className="skill-help"><SpellIcon skill={explained}/><div>
        <b>{spells[explained].title} · {game.used[rival].includes(explained) ? '已用' : '未用'}</b>
        <p>{spells[explained].info}</p>每局限用一次。
      </div></div>
      case 'history': case 'previous': {
        const previousGame = !paired && cpu.previous?.id !== id ? cpu.previous : null
        const archived = panel === 'previous' ? previousGame : null
        return <>
          {previousGame && <div className="tabs">
            <button aria-pressed={!archived} disabled={opening} onClick={() => reviewAt()}>本局</button>
            <button aria-pressed={!!archived} onClick={() => setPanel('previous')}>上一局</button>
          </div>}
          {archived
            ? <HistoryPanel key={'prev-' + archived.id} game={archived.game} dice={archived.dice} seat={0}
                label={'電腦對戰 · ' + (archived.level ? levels[archived.level] : '未分級')}/>
            : <HistoryPanel key={id} start={reviewStart} game={game} dice={dice} seat={seat}
                label={online ? '線上對戰' : (cpu.practice ? '練習局' : '電腦對戰') + ' · ' + (cpu.legacy ? '未分級' : levels[level])}/>}
        </>
      }
      case 'switch': return <>
        <p className="center">切換至{variants[otherVariant]}會結束目前進度，重新擲骰開局。未完成的對局不計戰績。</p>
        <div className="buttons">
          <button className="secondary" onClick={close}>取消</button>
          <button className="primary" disabled={!localReady} onClick={() => {
            cancel()
            cpu.restart(otherVariant)
            close()
          }}>確認切換</button>
        </div>
      </>
      case 'difficulty': return <>
        <VariantPicker value={variant} change={switchVariant} disabled={!localReady}/>
        <p className="center">{cpu.practice ? '練習局可隨時調整，立即生效，不計戰績。' :
          locked ? '本局為' + levels[level] + '，調整難度將於下局生效。' : '第一次擲骰後鎖定本局難度，同點重擲也不變。'}</p>
        {levelIds.map(l =>
          <button className="option" key={l} aria-pressed={l === selectedLevel} disabled={!localReady} onClick={() => { cpu.setLevel(l); close() }}>
            <b>{levels[l]}</b><span>{(classic ? classicLevels : levelInfo)[l]}</span>{selectedLevel === l && <Check/>}
          </button>)}
      </>
      case 'end': return result && <>
        <ResultSummary game={game} seat={seat} jump={reviewAt}>
          {!online && canSpeak(prefs) && master.parting &&
            <blockquote className="parting">
              {opponentId !== 'xuan' && <SpeakingPortrait id={opponentId} mood={master.mood}/>}
              <span>{opponentName}「{quote(master.parting)}」</span>
            </blockquote>}
        </ResultSummary>
        {online && <div className="result-room">
          <span role="status">{opponent?.left ? '對手已離開房間' : me?.rematch ? '等待對手同意再戰' : opponent?.rematch ? '對手邀你再戰一局' : '再戰將重新選擇先後手'}</span>
          {chatButton}
          {room?.mode === 'match' && <button className="secondary" onClick={matchAgain}>重新配對</button>}
        </div>}
        <div className="result-actions">
          <button className="secondary" onClick={finishToHome}><House/>回到首頁</button>
          <button className="primary" onClick={restart} disabled={opponent?.left || me?.rematch || (online ? reconnecting : cpu.busy)}><Swords/>再玩一局</button>
          <button className="secondary" onClick={() => reviewAt()}><ScrollText/>回顧棋局</button>
        </div>
      </>
      case 'propose': return <>
        <p className="center">向{opponentName}提和嗎？<br/>對方同意就以和棋結算，婉拒後仍由你行棋。</p>
        <div className="buttons"><button className="secondary" onClick={close}>取消</button>
          <button className="primary" disabled={!myTurn || cpu.drawCooldown > 0} onClick={confirm}><Handshake/>送出提和</button>
        </div>
      </>
      case 'draw': case 'resign': case 'leave': case 'restart': return <>
        <p className="center">{panel === 'draw' ? (online ? '對手' : opponentName) + '提議本局以和棋結束。' : panel === 'leave' ? '現在離房將視為認輸，確定離開？' :
          panel === 'resign' ? (!online && cpu.practice ? '確定結束本局練習？' : '認輸會計入戰績，確定結束本局？') : '將重新洗棋，現在的進度會被取代。'}</p>
        <div className="buttons"><button className="secondary" onClick={close}>{panel === 'draw' ? '繼續對局' : '取消'}</button>
          <button className="primary" onClick={confirm}>{panel === 'draw' ? '同意和棋' : '確認' + titles[panel]}</button></div>
      </>
    }
  }
  const deadline = room?.deadline
  const reconnect = opponent?.reconnectUntil
  // The server processes a turn deadline first on a tie, before rounding.
  const turnFirst = !!deadline && !!reconnect && deadline <= reconnect
  const strikes = online ? room!.timeouts[game.turn] : 0
  const turnTimer = online && !!deadline && <span className="turn-limit" data-first={turnFirst} data-strikes={strikes} role="timer">
    {game.turn === seat ? '我方' : '對手'}{strikes ? ' ' + strikes + '/3' : '行棋'} <Timer key={deadline} until={deadline} offset={clockOffset}/>
  </span>
  const network = inRoom && <div className="network">
    <span className="room-label">{room!.mode === 'private' ? '房號 ' + room!.code : '快速配對'} · 第 {room!.round} 局</span>
    {reconnect ? <span className="reconnect" data-first={!turnFirst} role="timer">
      對手重連 <Timer until={reconnect} offset={clockOffset}/>
    </span> : throwing && <span className="room-label">擲骰期間不計時</span>}
  </div>
  const prompt = screen.phone && (chosen != null || skill) ? message() : ''
  const caption = notice ? <FloatNote key={notice} text={notice}/>
    : preview ? <FloatNote key={preview.id} text={preview.text}/>
    : prompt ? <FloatNote key={prompt} text={prompt}/> : master.line
  if (!cpu.ready && !paired) return <main role="status">讀取棋局中…</main>
  const lobby = onCover && !panel && !connecting && !room
  return <PieceTheme.Provider value={appearance.pieces}><div data-pieces={appearance.pieces} data-board={appearance.board}
    data-scene={appearance.background} style={appearance.background === 'jade' ? undefined :
      { '--artwork': 'url("' + sceneUrl(appearance.background) + '")' } as CSSProperties}
    data-phone={screen.phone} data-portrait={screen.portrait} className={'app' + (!prefs.motion ? ' still' : '') + (onCover ? ' at-home' : '')}>
    <WalletPanel lobby={lobby}/>
    {onCover ? <Cover atelier={() => setPanel('atelier')} music={prefs.music} ready={localReady} resume={canContinue} enter={enter} start={startSolo}
      online={() => setPanel('lobby')} rules={() => setPanel('rules')} settings={() => setPanel('prefs')} toggleMusic={toggleMusic}/> : <>
    <div className="landscape" aria-hidden="true">{prefs.motion && sparks.map((style, i) => <i key={i} style={style}/>)}</div>
    <main className="match" inert={!!result}>
      <section className="table" data-variant={variant} data-opening={opening}>
        <div className="top row">
          {player(rival)}
          <div className="status" role="status">
            {network}
            {fixedLast && <LastMove move={fixedLast} seat={seat}/>}
            {!screen.phone && !throwing && <div className="prompt">{message()}</div>}
            {threat && <ThreatButton game={game} lines={lines} expanded={showThreats} selected={selectedThreat} toggle={() => {
              master.hide(); setNotice(''); inspect(showThreats ? null : { game, index: -1 }); playSound('preview')
            }}/>}
          </div>
        </div>
        {showThreats && <ThreatList game={game} lines={lines} selected={selectedThreat}
          choose={line => inspect({ game, index: lines.indexOf(line) })}/>}
        <Board key={id} seat={seat} game={game} quality={prefs.quality} motion={prefs.motion}
          threat={selectedThreat} onPreview={() => inspect(null)}
          chosen={chosen} options={prefs.hints || skill ? options : undefined} sources={sources}
          overlay={<>{firstTurn}{!result && !panel && !chatVisible && !showThreats && !master.strip && caption}</>}
          onCell={myTurn ? at => { master.hide(); inspect(null); clickCell(at) } : undefined}>
          {opening && dice && <DiceStage opponentName={opponentName} key={id} dice={dice} seat={seat} online={throwing}
            motion={prefs.motion} offset={throwing ? clockOffset : 0}
            disabled={!throwing && !localReady} blocked={throwing && (reconnecting || !opponent?.online)}
            roll={attempt => throwing ? send({ type: 'roll', round: room!.round, attempt }) : cpu.roll()}/>}
        </Board>
        <div className="table-footer">
          {opening && soloTable && <DifficultyPicker level={level} locked={locked} disabled={!localReady} change={cpu.setLevel}/>}
          {throwing && <p className="roll-hint">各擲兩顆骰子，總點數高者先手</p>}
          {!opening && !choosing && <LossTray history={history} sides={sides} seat={seat} timer={turnTimer}/>}
        </div>
        <div className="bottom row">
          {player(seat)}
          {opening ? <div className="spells variant-bar">
            {paired || dice?.rolls[0] ? <b>{variants[variant]}</b> :
              <VariantPicker value={variant} change={switchVariant} disabled={!localReady}/>}
          </div> : classic ? <div className="spells classic-strip">
            <b>經典暗棋</b><span>第 {history.length + (result ? 0 : 1)} 手</span>
          </div> : <div className="spells">{skillIds.map(s => {
            const used = game.used[seat].includes(s)
            return <button className={'spell ' + s + (used ? ' spent' : '')} key={s} onClick={() => { master.hide(); toggleSkill(s) }}
              aria-pressed={s === skill} disabled={used || !myTurn} onPointerEnter={e => { if (e.pointerType !== 'touch') setHint(s) }}
              onPointerLeave={e => { if (e.pointerType !== 'touch') setHint(null) }}>
              <SpellIcon skill={s}/><span><b>{spells[s].title}</b><small>{used ? '已施展' : skill === s ? '點擊取消' : spells[s].sub}</small></span>
            </button>
          })}</div>}
          <div className="rail-tools">
            {opening && outfitButton}
            {inRoom && !panel && chatButton}
            <PhoneTools more={() => setPanel('more')} screen={screen}/>
          </div>
        </div>
        {!panel && master.strip}
      </section>
      {cpu.warning && <div className="save-warning" role="alert">{cpu.warning}</div>}
    </main>
    </>}
    {!inApp && lobby && !conflict && <aside className="tw-rating" aria-label="遊戲分級與警語">
      <img src={rating15} alt="輔導十五歲級"/>
      <div>
        <strong>棋奕、菸酒、<span>牌類及益智娛樂</span>（擲骰）</strong>
        <p>請留意遊戲時間，避免沉迷。<wbr/>不得利用本遊戲賭博或從事違法行為。</p>
      </div>
    </aside>}
    {conflict ? <Modal key="conflict" title="其他分頁已更新棋局" notice={cpu.warning}>
      <p>本頁已暫停。你可以載入最新的正式對局，或在這個分頁繼續練習。練習局不計戰績，也不會覆蓋正式進度或上一局棋譜。</p>
      <div className="buttons">
        <button className="primary" disabled={cpu.busy} onClick={() => resolveConflict(false)}>載入最新進度</button>
        <button className="secondary" disabled={cpu.busy} onClick={() => resolveConflict(true)}>保留本頁練習</button>
      </div>
    </Modal> : panel && <Modal key={panel === 'end' ? 'outcome' : 'panel'}
      outcome={panel === 'end' ? (result?.winner == null ? 'draw' : result.winner === seat ? 'win' : 'loss') : undefined}
      mode={panel === 'end' ? variants[variant] : undefined} backToResult={reviewingResult}
      title={panel === 'profile' && firstVisit ? '建立棋手身分' : choosing ? '決定先手' : panel === 'draw' && !online ? opponentName + '提和' : panel === 'end' ? conclusion : titles[panel]} close={panel === 'end' ? undefined : close} wide={panel === 'history' || panel === 'previous' || panel === 'rules'} notice={chatVisible ? '' : notice}>
      {renderPanel()}
    </Modal>}
    {chatVisible && paired && room && <Modal title="與對手聊天" close={() => showChat(false)} notice={notice}>
      <Chat net={{ ...net, room }} timer={room.deadline && <Timer until={room.deadline} offset={clockOffset}/>}/>
    </Modal>}
    {onCover && !!notice && !panel && !chatVisible && <div className="toast" role="status">{notice}</div>}
    {screen.portrait && <RotationHint display={screen} online={!!room?.game && !room.game.result}/>}
  </div></PieceTheme.Provider>
}
