import type { ReactNode } from 'react'

interface ScoreboardProps {
  score?: number
  /** isi utama papan (huruf besar, dsb.) */
  children?: ReactNode
  flash?: boolean
}

export function Scoreboard({ score, children, flash = false }: ScoreboardProps) {
  return (
    <div className={`scoreboard ${flash ? 'scoreboard--flash' : ''}`}>
      {children && <div className="scoreboard-main">{children}</div>}
      {score !== undefined && (
        <div className="scoreboard-score">
          <span className="scoreboard-ball">⚽</span> {score}
        </div>
      )}
    </div>
  )
}
