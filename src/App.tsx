import { useEffect, useState } from 'react'
import { play, preload } from './audio/AudioManager'
import { InstallButton } from './components/InstallButton'
import { Player } from './components/Player'
import { ALFABET, HIJAIYAH, type World } from './data/letters'
import { PHRASES } from './data/phrases'
import { WORDS } from './data/words'
import { KataGame } from './games/KataGame'
import { KomentatorGame } from './games/KomentatorGame'
import { LineupGame } from './games/LineupGame'
import { OperGame } from './games/OperGame'
import { PenaltiGame } from './games/PenaltiGame'
import { setJersey, useProgress } from './state/progress'

type Screen = 'home' | 'penalti' | 'oper' | 'lineup' | 'kata' | 'komentator'

const JERSEYS = ['#e63946', '#4895ef', '#2f9e50', '#f59e0b', '#9d4edd']

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [world, setWorld] = useState<World>('alfabet')
  const progress = useProgress()

  useEffect(() => {
    // pre-decode audio inti supaya permainan pertama terasa instan
    preload([
      ...Object.keys(PHRASES),
      ...ALFABET.slice(0, 8).map((l) => `alfabet/${l.id}`),
      ...HIJAIYAH.slice(0, 8).map((l) => `hijaiyah/${l.id}`),
      ...WORDS.slice(0, 6).map((w) => `kata/${w.id}`),
    ])
  }, [])

  const exit = () => setScreen('home')

  switch (screen) {
    case 'penalti':
      return <PenaltiGame world={world} onExit={exit} />
    case 'oper':
      return <OperGame world={world} onExit={exit} />
    case 'komentator':
      return <KomentatorGame world={world} onExit={exit} />
    case 'lineup':
      return <LineupGame world={world} onExit={exit} />
    case 'kata':
      return <KataGame onExit={exit} />
  }

  return (
    <div className={`home ${world === 'hijaiyah' ? 'home--night' : ''}`}>
      <header className="home-header">
        <h1 className="home-title">⚽ Bola Belajar</h1>
        <div className="home-trophies">{'🏆'.repeat(Math.min(progress.trophies, 8))}</div>
        <InstallButton />
      </header>

      <div className="world-toggle">
        <button
          className={`world-btn ${world === 'alfabet' ? 'world-btn--on' : ''}`}
          onClick={() => setWorld('alfabet')}
        >
          ☀️ A B C
        </button>
        <button
          className={`world-btn ${world === 'hijaiyah' ? 'world-btn--on' : ''}`}
          onClick={() => setWorld('hijaiyah')}
        >
          🌙 ا ب ت
        </button>
      </div>

      <main className="game-grid">
        <button className="game-card" onClick={() => setScreen('penalti')}>
          <span className="game-emoji">🥅</span>
          <span>Tendangan Penalti</span>
        </button>
        <button className="game-card" onClick={() => setScreen('oper')}>
          <span className="game-emoji">🤝</span>
          <span>Oper ke Teman</span>
        </button>
        <button className="game-card" onClick={() => setScreen('komentator')}>
          <span className="game-emoji">🎤</span>
          <span>Komentator Cilik</span>
        </button>
        <button className="game-card" onClick={() => setScreen('lineup')}>
          <span className="game-emoji">✨</span>
          <span>Line-up Pemain</span>
        </button>
        {world === 'alfabet' && (
          <button className="game-card" onClick={() => setScreen('kata')}>
            <span className="game-emoji">📺</span>
            <span>Kata di Layar</span>
          </button>
        )}
      </main>

      <footer className="home-footer">
        <div className="jersey-row">
          {JERSEYS.map((c) => (
            <button
              key={c}
              aria-label="pilih warna jersey"
              className={`jersey-dot ${progress.jersey === c ? 'jersey-dot--on' : ''}`}
              style={{ background: c }}
              onClick={() => {
                setJersey(c)
                void play('komentator/hebat_1')
              }}
            />
          ))}
        </div>
        <div className="home-mascot">
          <Player jersey={progress.jersey} number="10" pose="cheer" face="senang" />
        </div>
      </footer>
    </div>
  )
}
