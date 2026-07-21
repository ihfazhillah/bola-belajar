import type { CSSProperties } from 'react'

export type PlayerPose = 'idle' | 'run' | 'kick' | 'cheer' | 'dive' | 'sad'
export type PlayerFace = 'senang' | 'wow' | 'fokus' | 'sedih'

interface PlayerProps {
  jersey?: string
  skin?: string
  number?: string
  face?: PlayerFace
  pose?: PlayerPose
  /** papan huruf yang dipegang pemain (opsional) */
  board?: string
  flip?: boolean
  style?: CSSProperties
  onClick?: () => void
}

/**
 * Karakter gaya Rayman: kepala, tangan, dan sepatu melayang terpisah
 * dari badan — tiap bagian adalah <g> sendiri sehingga bisa dianimasikan
 * murni lewat CSS transform (lihat kelas .p-head, .p-hand, .p-shoe di CSS).
 */
export function Player({
  jersey = '#e63946',
  skin = '#f4c58f',
  number,
  face = 'senang',
  pose = 'idle',
  board,
  flip = false,
  style,
  onClick,
}: PlayerProps) {
  return (
    <div
      className={`player player--${pose} ${onClick ? 'player--tappable' : ''}`}
      style={{ ...style, ['--jersey' as string]: jersey }}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 100 150"
        className="player-svg"
        style={flip ? { transform: 'scaleX(-1)' } : undefined}
      >
        {/* bayangan */}
        <ellipse cx="50" cy="144" rx="26" ry="5" fill="rgba(0,0,0,.18)" />

        {/* sepatu — melayang, tanpa kaki */}
        <g className="p-shoe p-shoe--l">
          <ellipse cx="36" cy="136" rx="12" ry="7" fill="#2b2d42" />
          <ellipse cx="33" cy="134" rx="6" ry="3" fill="#fff" opacity=".9" />
        </g>
        <g className="p-shoe p-shoe--r">
          <ellipse cx="64" cy="136" rx="12" ry="7" fill="#2b2d42" />
          <ellipse cx="61" cy="134" rx="6" ry="3" fill="#fff" opacity=".9" />
        </g>

        {/* badan / jersey */}
        <g className="p-body">
          <path
            d="M30 82 Q30 70 50 70 Q70 70 70 82 L68 112 Q68 120 50 120 Q32 120 32 112 Z"
            fill="var(--jersey)"
          />
          <path d="M30 82 Q30 70 50 70 L50 76 Q36 76 36 84 Z" fill="rgba(255,255,255,.35)" />
          {/* celana */}
          <path d="M34 112 Q50 120 66 112 L66 124 Q50 130 34 124 Z" fill="#fff" />
          {number && (
            <text
              x="50"
              y="102"
              textAnchor="middle"
              fontSize="24"
              fontWeight="900"
              fill="#fff"
              style={{ fontFamily: 'inherit' }}
            >
              {number}
            </text>
          )}
        </g>

        {/* tangan — bulatan melayang */}
        <g className="p-hand p-hand--l">
          <circle cx="16" cy="92" r="9" fill={skin} />
        </g>
        <g className="p-hand p-hand--r">
          <circle cx="84" cy="92" r="9" fill={skin} />
        </g>

        {/* kepala — melayang di atas badan, celah ± setengah kepala */}
        <g className="p-head">
          <circle cx="50" cy="30" r="26" fill={skin} />
          {/* rambut */}
          <path d="M26 22 Q30 2 50 4 Q72 2 74 24 Q64 10 50 12 Q36 10 26 22" fill="#3a2b20" />
          <Face kind={face} />
        </g>

        {/* papan huruf */}
        {board && (
          <g className="p-board">
            <rect x="24" y="52" width="52" height="40" rx="8" fill="#fffbe6" stroke="#e0a800" strokeWidth="3" />
            <text
              x="50"
              y="83"
              textAnchor="middle"
              fontSize="30"
              fontWeight="900"
              fill="#2b2d42"
              style={{ fontFamily: 'inherit' }}
            >
              {board}
            </text>
          </g>
        )}
      </svg>
    </div>
  )
}

/** Mata karakter berbentuk huruf hamzah (ء) — permintaan khusus. */
function HamzahEyes({ y = 29, size = 13 }: { y?: number; size?: number }) {
  return (
    <>
      <text
        x="40"
        y={y + size * 0.38}
        textAnchor="middle"
        fontSize={size}
        fontWeight="900"
        fill="#2b2d42"
      >
        ء
      </text>
      <text
        x="60"
        y={y + size * 0.38}
        textAnchor="middle"
        fontSize={size}
        fontWeight="900"
        fill="#2b2d42"
      >
        ء
      </text>
    </>
  )
}

function Face({ kind }: { kind: PlayerFace }) {
  switch (kind) {
    case 'wow':
      return (
        <>
          <HamzahEyes y={28} size={16} />
          <ellipse cx="50" cy="44" rx="7" ry="8" fill="#2b2d42" />
          <ellipse cx="50" cy="47" rx="4" ry="4" fill="#e5737f" />
        </>
      )
    case 'fokus':
      return (
        <>
          <HamzahEyes y={31} size={12} />
          <path d="M33 21 L46 24 M67 21 L54 24" stroke="#2b2d42" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 44 Q50 48 58 44" stroke="#2b2d42" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )
    case 'sedih':
      return (
        <>
          <HamzahEyes y={31} size={12} />
          <path d="M42 47 Q50 41 58 47" stroke="#2b2d42" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      )
    default:
      return (
        <>
          <HamzahEyes y={29} size={13} />
          <path d="M40 42 Q50 52 60 42" stroke="#2b2d42" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="38" r="4" fill="#f2a2a8" opacity=".7" />
          <circle cx="68" cy="38" r="4" fill="#f2a2a8" opacity=".7" />
        </>
      )
  }
}
