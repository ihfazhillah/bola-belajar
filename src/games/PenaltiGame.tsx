import { useCallback, useEffect, useRef, useState } from 'react'
import { play, playSequence } from '../audio/AudioManager'
import { Ball } from '../components/Ball'
import { Confetti } from '../components/Confetti'
import { Player } from '../components/Player'
import { Scoreboard } from '../components/Scoreboard'
import { Stadium } from '../components/Stadium'
import type { Letter, World } from '../data/letters'
import { audioKey } from '../data/letters'
import { randomGol, randomHampir } from '../data/phrases'
import { addGoal, useProgress } from '../state/progress'
import { openPool, pickRound } from './pool'
import { TrophyOverlay } from './TrophyOverlay'

const ROUNDS = 5
type Phase = 'ask' | 'kick' | 'goal' | 'miss' | 'trophy'

interface Round {
  target: Letter
  options: Letter[]
}

export function PenaltiGame({ world, onExit }: { world: World; onExit: () => void }) {
  const progress = useProgress()
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [phase, setPhase] = useState<Phase>('ask')
  const [current, setCurrent] = useState<Round | null>(null)
  const [misses, setMisses] = useState(0)
  const [kickTo, setKickTo] = useState(0)
  // 0/1/2 = zona tempat kiper berada; 1 = berdiri di tengah
  const [keeperZone, setKeeperZone] = useState(1)
  // arah miring kiper saat terbang, mengikuti arah lompatannya
  const [diveDir, setDiveDir] = useState<'left' | 'right' | 'up'>('up')
  const busy = useRef(false)

  const askRound = useCallback(
    async (r: Round) => {
      setPhase('ask')
      await playSequence(['komentator/tendang_ke', audioKey(world, r.target)])
    },
    [world],
  )

  const nextRound = useCallback(() => {
    const r = pickRound(openPool(world, progress.stickers[world]), 3)
    setCurrent(r)
    setMisses(0)
    setKeeperZone(1)
    void askRound(r)
    // progress.stickers sengaja tidak jadi dependency: kolam cukup dievaluasi saat ronde dibuat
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
    setKickTo(index)
    // gol → kiper salah terbang ke samping (tak pernah diam di tengah);
    // salah → kiper terbang menangkap bola
    let dive: number
    if (correct) {
      dive = index === 0 ? 2 : index === 2 ? 0 : Math.random() < 0.5 ? 0 : 2
    } else {
      dive = index
    }
    setKeeperZone(dive)
    setDiveDir(dive === 0 ? 'left' : dive === 2 ? 'right' : 'up')
    setPhase('kick')
    await new Promise((r) => setTimeout(r, 700))

    if (correct) {
      setPhase('goal')
      setScore((s) => s + 1)
      addGoal(world, current.target.id)
      await playSequence([randomGol(), audioKey(world, current.target)])
      await new Promise((r) => setTimeout(r, 600))
      busy.current = false
      if (round + 1 >= ROUNDS) {
        setPhase('trophy')
      } else {
        setRound((r) => r + 1)
        nextRound()
      }
    } else {
      setPhase('miss')
      await play(randomHampir())
      setMisses((m) => m + 1)
      busy.current = false
      setKeeperZone(1)
      void askRound(current)
    }
  }

  if (phase === 'trophy') return <TrophyOverlay world={world} onExit={onExit} />

  return (
    <Stadium night={world === 'hijaiyah'}>
      <button className="back-btn" onClick={onExit}>⬅️</button>
      <Scoreboard score={score} flash={phase === 'goal'}>
        {current?.target.glyph}
      </Scoreboard>

      <div className="goal-area">
        <div className="goal-frame">
          {current?.options.map((letter, i) => (
            <button
              key={letter.id}
              className={`goal-zone ${
                phase === 'goal' && i === kickTo ? 'goal-zone--hit' : ''
              } ${misses >= 2 && letter.id === current.target.id ? 'goal-zone--hint' : ''}`}
              onClick={() => choose(i)}
            >
              {letter.glyph}
            </button>
          ))}
          <div
            className={`keeper keeper--${phase} keeper--${diveDir}`}
            style={{ left: ['20%', '50%', '80%'][keeperZone] }}
          >
            <Player
              jersey="#f59e0b"
              face={phase === 'goal' ? 'sedih' : phase === 'miss' ? 'senang' : 'fokus'}
              pose={phase === 'goal' || phase === 'kick' || phase === 'miss' ? 'dive' : 'idle'}
            />
          </div>
        </div>
      </div>

      <div className="penalty-floor">
        <Ball
          className={
            phase === 'kick' || phase === 'goal' || phase === 'miss'
              ? `ball--fly ball--fly-${kickTo}`
              : ''
          }
        />
        <div className="striker">
          <Player
            jersey={progress.jersey}
            number="10"
            face={phase === 'goal' ? 'wow' : 'senang'}
            pose={phase === 'kick' ? 'kick' : phase === 'goal' ? 'cheer' : 'idle'}
          />
        </div>
      </div>

      {phase === 'goal' && <Confetti />}
      {phase === 'goal' && <div className="gol-banner">GOL!</div>}
    </Stadium>
  )
}
