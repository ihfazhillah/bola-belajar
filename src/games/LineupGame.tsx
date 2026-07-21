import { useCallback, useEffect, useState } from 'react'
import { play, playSequence } from '../audio/AudioManager'
import { Confetti } from '../components/Confetti'
import { Player } from '../components/Player'
import { Stadium } from '../components/Stadium'
import { audioKey, lettersOf, type Letter, type World } from '../data/letters'
import { useProgress } from '../state/progress'

const GROUP = 7

/**
 * Perkenalan starting line-up: pemain masuk satu per satu, komentator
 * menyebut "nomor punggung"-nya (huruf). Mode eksplorasi — tap pemain
 * untuk mendengar hurufnya lagi. Berlaku untuk alfabet maupun hijaiyah.
 */
export function LineupGame({ world, onExit }: { world: World; onExit: () => void }) {
  const progress = useProgress()
  const [group, setGroup] = useState(0)
  const [shown, setShown] = useState(0)
  const [active, setActive] = useState(-1)
  const [done, setDone] = useState(false)

  const all = lettersOf(world)
  const letters = all.slice(group * GROUP, group * GROUP + GROUP)
  const groups = Math.ceil(all.length / GROUP)

  const introduce = useCallback(
    async (index: number, letter: Letter) => {
      setActive(index)
      await playSequence(['komentator/nomor_punggung', audioKey(world, letter)])
      setActive(-1)
    },
    [world],
  )

  useEffect(() => {
    let cancelled = false
    setShown(0)
    setDone(false)
    void (async () => {
      await play('komentator/lineup')
      for (let i = 0; i < letters.length; i++) {
        if (cancelled) return
        setShown(i + 1)
        await introduce(i, letters[i])
        await new Promise((r) => setTimeout(r, 250))
      }
      if (!cancelled) setDone(true)
    })()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group])

  return (
    <Stadium night={world === 'hijaiyah'}>
      <button className="back-btn" onClick={onExit}>⬅️</button>

      <div className="lineup-row">
        {letters.slice(0, shown).map((letter, i) => (
          <div key={letter.id} className={`lineup-slot ${active === i ? 'lineup-slot--active' : ''}`}>
            <div className="lineup-glyph">{letter.glyph}</div>
            <Player
              jersey={progress.jersey}
              face={active === i ? 'wow' : 'senang'}
              pose={active === i ? 'cheer' : 'idle'}
              onClick={() => void introduce(i, letter)}
            />
          </div>
        ))}
      </div>

      {done && (
        <>
          <Confetti count={16} />
          <div className="lineup-nav">
            {group > 0 && (
              <button className="big-btn" onClick={() => setGroup((g) => g - 1)}>⬅️</button>
            )}
            {group < groups - 1 ? (
              <button className="big-btn" onClick={() => setGroup((g) => g + 1)}>➡️</button>
            ) : (
              <button className="big-btn" onClick={onExit}>🏟️ Selesai!</button>
            )}
          </div>
        </>
      )}
    </Stadium>
  )
}
