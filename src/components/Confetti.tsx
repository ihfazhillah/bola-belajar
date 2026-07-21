const COLORS = ['#ffd93d', '#e63946', '#4895ef', '#2f9e50', '#ff8fab', '#fff']

export function Confetti({ count = 36 }: { count?: number }) {
  return (
    <div className="confetti" aria-hidden>
      {[...Array(count)].map((_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${(i * 97) % 100}%`,
            background: COLORS[i % COLORS.length],
            animationDelay: `${(i % 12) * 0.09}s`,
            animationDuration: `${1.6 + (i % 5) * 0.25}s`,
          }}
        />
      ))}
    </div>
  )
}
