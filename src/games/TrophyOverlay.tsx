import { useEffect } from 'react'
import { play } from '../audio/AudioManager'
import { Confetti } from '../components/Confetti'
import { Player } from '../components/Player'
import type { World } from '../data/letters'
import { addTrophy, useProgress } from '../state/progress'

export function TrophyOverlay({ world, onExit }: { world: World; onExit: () => void }) {
  const progress = useProgress()

  useEffect(() => {
    addTrophy()
    void play('komentator/piala')
  }, [])

  return (
    <div className={`trophy-screen ${world === 'hijaiyah' ? 'trophy-screen--night' : ''}`}>
      <Confetti count={60} />
      <div className="trophy-cup">🏆</div>
      <div className="trophy-players">
        <Player jersey={progress.jersey} number="10" pose="cheer" face="wow" />
        <Player jersey={progress.jersey} number="7" pose="cheer" face="senang" />
        <Player jersey={progress.jersey} number="9" pose="cheer" face="wow" />
      </div>
      <button className="big-btn" onClick={onExit}>
        🏟️ Main Lagi!
      </button>
    </div>
  )
}
