import { useCallback, useEffect, useRef, useState } from 'react'
import { play, playSequence } from '../audio/AudioManager'
import { Ball } from '../components/Ball'
import { Confetti } from '../components/Confetti'
import { Player } from '../components/Player'
import { Scoreboard } from '../components/Scoreboard'
import { Stadium } from '../components/Stadium'
import type { Letter, World } from '../data/letters'
import { audioKey } from '../data/letters'
import { randomGol } from '../data/phrases'
import { addGoal, useProgress } from '../state/progress'
import { matchRecording, webSpeechCheck } from '../stt/matcher'
import { ensureMic, record } from '../stt/recorder'
import { openPool, pickRound } from './pool'
import { TrophyOverlay } from './TrophyOverlay'

const ROUNDS = 5
type Phase = 'ask' | 'listening' | 'thinking' | 'kick' | 'goal' | 'retry' | 'trophy'

/**
 * "Komentator Cilik": anak menyebutkan huruf di papan skor sebelum
 * tendangan bebas. Pengecekan MFCC+DTW sangat longgar; percobaan kedua
 * selalu berujung gol (auto-puji) — tidak pernah ada kegagalan.
 */
export function KomentatorGame({ world, onExit }: { world: World; onExit: () => void }) {
  const progress = useProgress()
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [phase, setPhase] = useState<Phase>('ask')
  const [target, setTarget] = useState<Letter | null>(null)
  const [decoys, setDecoys] = useState<Letter[]>([])
  const [attempts, setAttempts] = useState(0)
  const [salto, setSalto] = useState(false)
  const [micOk, setMicOk] = useState(true)
  const busy = useRef(false)

  const askRound = useCallback(
    async (letter: Letter) => {
      setPhase('ask')
      await playSequence(['komentator/sebutkan', audioKey(world, letter)])
    },
    [world],
  )

  const nextRound = useCallback(() => {
    const pool = openPool(world, progress.stickers[world])
    const { target: t, options } = pickRound(pool, Math.min(6, pool.length))
    setTarget(t)
    setDecoys(options.filter((o) => o.id !== t.id))
    setAttempts(0)
    void askRound(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world, askRound])

  useEffect(() => {
    void (async () => {
      const ok = await ensureMic()
      setMicOk(ok)
      await play('komentator/mic_siap')
      nextRound()
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function scoreGoal(isSalto: boolean) {
    if (!target) return
    setSalto(isSalto)
    setPhase('kick')
    await new Promise((r) => setTimeout(r, 700))
    setPhase('goal')
    setScore((s) => s + 1)
    addGoal(world, target.id)
    await playSequence([isSalto ? 'komentator/gol_salto' : randomGol(), audioKey(world, target)])
    busy.current = false
    if (round + 1 >= ROUNDS) {
      setPhase('trophy')
    } else {
      setRound((r) => r + 1)
      nextRound()
    }
  }

  async function listen() {
    if (!target || busy.current || (phase !== 'ask' && phase !== 'retry')) return
    busy.current = true

    // tanpa mikrofon: tap mik = langsung tendang (mode eksplorasi tetap jalan)
    if (!micOk) {
      await scoreGoal(false)
      return
    }

    setPhase('listening')
    // Web Speech berjalan paralel dengan perekaman lokal (opsional, online saja)
    const webPromise = webSpeechCheck(world, target)
    const recording = await record(2200)
    setPhase('thinking')

    let verdict: 'strong' | 'ok' | 'no' | 'silent' = 'ok'
    if (recording) {
      verdict = await matchRecording(recording, world, target, decoys)
    }
    const webOk = await webPromise
    if (webOk === true && verdict !== 'strong') verdict = 'strong'

    const pass = verdict === 'strong' || verdict === 'ok' || attempts >= 1
    if (pass) {
      await scoreGoal(verdict === 'strong')
    } else {
      setAttempts((a) => a + 1)
      setPhase('retry')
      await play(verdict === 'silent' ? 'komentator/mic_siap' : 'komentator/hampir_1')
      await play(audioKey(world, target))
      busy.current = false
      setPhase('ask')
    }
  }

  if (phase === 'trophy') return <TrophyOverlay world={world} onExit={onExit} />

  const listening = phase === 'listening'

  return (
    <Stadium night={world === 'hijaiyah'}>
      <button className="back-btn" onClick={onExit}>⬅️</button>
      <Scoreboard score={score} flash={phase === 'goal'}>
        <span className="scoreboard-letter">{target?.glyph}</span>
      </Scoreboard>

      <div className="komentator-floor">
        <Ball className={phase === 'kick' || phase === 'goal' ? 'ball--fly ball--fly-1' : ''} />
        <div className="striker">
          <Player
            jersey={progress.jersey}
            number="10"
            face={phase === 'goal' ? 'wow' : listening ? 'fokus' : 'senang'}
            pose={
              phase === 'kick'
                ? 'kick'
                : phase === 'goal'
                  ? salto
                    ? 'cheer'
                    : 'cheer'
                  : 'idle'
            }
          />
        </div>

        <button
          className={`mic-btn ${listening ? 'mic-btn--listening' : ''} ${phase === 'thinking' ? 'mic-btn--thinking' : ''}`}
          onClick={listen}
        >
          {listening ? '👂' : phase === 'thinking' ? '🤔' : '🎤'}
        </button>
        {listening && <div className="mic-hint">Ayo sebutkan!</div>}
      </div>

      {phase === 'goal' && <Confetti />}
      {phase === 'goal' && <div className="gol-banner">{salto ? 'GOL SALTO!' : 'GOL!'}</div>}
    </Stadium>
  )
}
