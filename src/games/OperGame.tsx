import { useCallback, useEffect, useRef, useState } from 'react'
import { play, playSequence } from '../audio/AudioManager'
import { Ball } from '../components/Ball'
import { Confetti } from '../components/Confetti'
import { Player } from '../components/Player'
import { Scoreboard } from '../components/Scoreboard'
import { Stadium } from '../components/Stadium'
import type { Letter, World } from '../data/letters'
import { audioKey } from '../data/letters'
import { randomHebat } from '../data/phrases'
import { addGoal, useProgress } from '../state/progress'
import { openPool, pickRound } from './pool'
import { TrophyOverlay } from './TrophyOverlay'

const ROUNDS = 5
type Phase = 'ask' | 'pass' | 'good' | 'steal' | 'trophy'

export function OperGame({ world, onExit }: { world: World; onExit: () => void }) {
  const progress = useProgress()
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [phase, setPhase] = useState<Phase>('ask')
  const [current, setCurrent] = useState<{ target: Letter; options: Letter[] } | null>(null)
  const [passTo, setPassTo] = useState(0)
  const [misses, setMisses] = useState(0)
  const busy = useRef(false)

  const askRound = useCallback(
    async (r: { target: Letter; options: Letter[] }) => {
      setPhase('ask')
      await playSequence(['komentator/oper_ke', audioKey(world, r.target)])
    },
    [world],
  )

  const nextRound = useCallback(() => {
    const r = pickRound(openPool(world, progress.stickers[world]), 3)
    setCurrent(r)
    setMisses(0)
    void askRound(r)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world, askRound])

  useEffect(() => {
    void play('komentator/ayo_main')
    const t = setTimeout(nextRound, 1400)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function choose(index: number) {
    if (!current || phase !== 'ask' || busy.current) return
    busy.current = true
    const chosen = current.options[index]
    const correct = chosen.id === current.target.id
    setPassTo(index)
    setPhase('pass')
    await new Promise((r) => setTimeout(r, 650))

    if (correct) {
      setPhase('good')
      setScore((s) => s + 1)
      addGoal(world, current.target.id)
      await playSequence([randomHebat(), audioKey(world, current.target)])
      busy.current = false
      if (round + 1 >= ROUNDS) {
        setPhase('trophy')
      } else {
        setRound((r) => r + 1)
        nextRound()
      }
    } else {
      setPhase('steal')
      await play('komentator/direbut')
      setMisses((m) => m + 1)
      busy.current = false
      void askRound(current)
    }
  }

  if (phase === 'trophy') return <TrophyOverlay world={world} onExit={onExit} />

  return (
    <Stadium night={world === 'hijaiyah'}>
      <button className="back-btn" onClick={onExit}>⬅️</button>
      <Scoreboard score={score} flash={phase === 'good'}>
        {current?.target.glyph}
      </Scoreboard>

      <div className="teammates">
        {current?.options.map((letter, i) => (
          <div
            key={letter.id}
            className={`teammate ${phase === 'good' && i === passTo ? 'teammate--happy' : ''} ${
              misses >= 2 && letter.id === current.target.id ? 'teammate--hint' : ''
            }`}
          >
            <Player
              jersey={progress.jersey}
              number={String(i + 2)}
              board={letter.glyph}
              face={phase === 'good' && i === passTo ? 'wow' : 'senang'}
              pose={phase === 'good' && i === passTo ? 'cheer' : 'idle'}
              onClick={() => choose(i)}
            />
          </div>
        ))}
      </div>

      {phase === 'steal' && (
        <div className="stealer">
          <Player jersey="#6c757d" face="fokus" pose="run" flip />
        </div>
      )}

      <div className="oper-floor">
        <Ball className={phase === 'pass' || phase === 'good' ? `ball--pass ball--pass-${passTo}` : ''} />
        <div className="striker striker--left">
          <Player
            jersey={progress.jersey}
            number="10"
            face={phase === 'good' ? 'wow' : 'senang'}
            pose={phase === 'pass' ? 'kick' : phase === 'good' ? 'cheer' : 'idle'}
          />
        </div>
      </div>

      {phase === 'good' && <Confetti count={20} />}
    </Stadium>
  )
}
