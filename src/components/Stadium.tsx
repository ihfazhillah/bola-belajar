import type { ReactNode } from 'react'

interface StadiumProps {
  /** siang = dunia alfabet, malam = dunia hijaiyah */
  night?: boolean
  children?: ReactNode
  /** isi layar besar stadion (mis. untuk mode Kata) */
  bigScreen?: ReactNode
}

export function Stadium({ night = false, children, bigScreen }: StadiumProps) {
  return (
    <div className={`stadium ${night ? 'stadium--night' : ''}`}>
      <svg
        className="stadium-bg"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* langit */}
        <rect width="1000" height="600" fill={night ? '#141a3d' : '#8ecbf5'} />
        {night ? (
          <>
            <circle cx="840" cy="70" r="34" fill="#f5f0da" />
            <circle cx="826" cy="62" r="30" fill="#141a3d" />
            {[...Array(24)].map((_, i) => (
              <circle
                key={i}
                cx={(i * 137 + 61) % 1000}
                cy={(i * 83 + 17) % 160}
                r={i % 3 === 0 ? 2.4 : 1.4}
                fill="#fff"
                opacity=".85"
              />
            ))}
          </>
        ) : (
          <>
            <circle cx="850" cy="80" r="45" fill="#ffd93d" />
            <ellipse cx="200" cy="70" rx="70" ry="24" fill="#fff" opacity=".85" />
            <ellipse cx="620" cy="110" rx="55" ry="18" fill="#fff" opacity=".75" />
          </>
        )}

        {/* tribun */}
        <path d="M0 180 Q500 120 1000 180 L1000 300 Q500 250 0 300 Z" fill={night ? '#2a2f57' : '#c9583c'} />
        {[...Array(40)].map((_, i) => (
          <circle
            key={i}
            cx={12 + i * 25}
            cy={215 + Math.sin(i * 1.7) * 16 + (i % 2) * 26}
            r="8"
            fill={['#ffd93d', '#f4c58f', '#8d5a3a', '#e63946', '#4895ef'][i % 5]}
          />
        ))}

        {/* lampu sorot malam */}
        {night && (
          <>
            <polygon points="120,40 60,180 180,180" fill="#fffbd6" opacity=".22" />
            <polygon points="880,40 820,180 940,180" fill="#fffbd6" opacity=".22" />
            <circle cx="120" cy="42" r="12" fill="#fffbd6" />
            <circle cx="880" cy="42" r="12" fill="#fffbd6" />
          </>
        )}

        {/* lapangan */}
        <rect y="280" width="1000" height="320" fill={night ? '#1c6b38' : '#2f9e50'} />
        {[...Array(5)].map((_, i) => (
          <rect
            key={i}
            y={280 + i * 64}
            width="1000"
            height="32"
            fill="#fff"
            opacity={night ? 0.05 : 0.08}
          />
        ))}
        {/* garis lapangan */}
        <ellipse cx="500" cy="600" rx="260" ry="90" fill="none" stroke="#fff" strokeWidth="4" opacity=".7" />
        <line x1="0" y1="600" x2="1000" y2="600" stroke="#fff" strokeWidth="4" opacity=".7" />
      </svg>

      {bigScreen && <div className="big-screen">{bigScreen}</div>}
      <div className="stadium-content">{children}</div>
    </div>
  )
}
