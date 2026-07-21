import type { Letter, World } from '../data/letters'
import { lettersOf } from '../data/letters'

/**
 * Kolam huruf yang "terbuka" untuk dimainkan: mulai 6 huruf pertama,
 * bertambah seiring stiker terkumpul (progres liga).
 */
export function openPool(world: World, stickers: string[]): Letter[] {
  const letters = lettersOf(world)
  const size = Math.min(letters.length, Math.max(6, stickers.length + 4))
  return letters.slice(0, size)
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Pilih target + (count-1) pengecoh dari kolam. */
export function pickRound(pool: Letter[], count: number): { target: Letter; options: Letter[] } {
  const options = shuffle(pool).slice(0, count)
  const target = options[Math.floor(Math.random() * options.length)]
  return { target, options }
}
