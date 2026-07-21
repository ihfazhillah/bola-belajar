import { useCallback, useEffect, useState } from 'react'
import { play, playSequence } from '../audio/AudioManager'
import { Player } from '../components/Player'
import { Stadium } from '../components/Stadium'
import { WORDS, type Word } from '../data/words'
import { useProgress } from '../state/progress'
import { shuffle } from './pool'

const ROUNDS = 5

/**
 * Segmen "jeda babak": layar raksasa stadion menampilkan benda,
 * komentator mengejanya huruf demi huruf lalu menyebut katanya.
 * Ejaan disusun dari klip huruf alfabet — tanpa audio ejaan khusus.
 */
export function KataGame({ onExit }: { onExit: () => void }) {
  const progress = useProgress()
  const [words] = useState<Word[]>(() => shuffle(WORDS).slice(0, ROUNDS))
  const [index, setIndex] = useState(0)
  const [spellAt, setSpellAt] = useState(-1)
  const [busy, setBusy] = useState(false)

  const word = words[index]

  const speak = useCallback(
    async (w: Word) => {
      setBusy(true)
      await play('komentator/dengarkan')
      for (let i = 0; i < w.text.length; i++) {
        setSpellAt(i)
        await play(`alfabet/${w.text[i]}`)
      }
      setSpellAt(-1)
      await playSequence([`kata/${w.id}`])
      setBusy(false)
    },
    [],
  )

  useEffect(() => {
    void (async () => {
      await play('komentator/istirahat')
      await speak(word)
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  return (
    <Stadium
      bigScreen={
        <div className="kata-screen" onClick={() => !busy && void speak(word)}>
          <div className="kata-emoji">{word.emoji}</div>
          <div className="kata-letters">
            {word.text.split('').map((ch, i) => (
              <span key={i} className={`kata-letter ${spellAt === i ? 'kata-letter--lit' : ''}`}>
                {ch.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      }
    >
      <button className="back-btn" onClick={onExit}>⬅️</button>

      <div className="kata-floor">
        <div className="striker striker--left">
          <Player jersey={progress.jersey} number="10" face="senang" pose={busy ? 'idle' : 'cheer'} />
        </div>
        {!busy && (
          <button
            className="big-btn kata-next"
            onClick={() => (index + 1 >= words.length ? onExit() : setIndex((i) => i + 1))}
          >
            {index + 1 >= words.length ? '🏟️ Selesai!' : '➡️'}
          </button>
        )}
      </div>
    </Stadium>
  )
}
