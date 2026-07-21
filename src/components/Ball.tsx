import type { CSSProperties } from 'react'

export function Ball({ style, className = '' }: { style?: CSSProperties; className?: string }) {
  return (
    <div className={`ball ${className}`} style={style}>
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="47" fill="#fff" stroke="#2b2d42" strokeWidth="4" />
        <polygon points="50,32 66,44 60,62 40,62 34,44" fill="#2b2d42" />
        <path d="M50 32 L50 12 M66 44 L84 38 M60 62 L70 80 M40 62 L30 80 M34 44 L16 38" stroke="#2b2d42" strokeWidth="3.5" fill="none" />
        <ellipse cx="36" cy="30" rx="10" ry="6" fill="#fff" opacity=".8" transform="rotate(-30 36 30)" />
      </svg>
    </div>
  )
}
