/**
 * Sinyal tambahan opsional lewat Web Speech API (butuh internet di Chrome).
 * Bukan dependensi: kalau API tidak ada / offline / error → resolve null.
 */

type SpeechRecognitionCtor = new () => SpeechRecognitionLike

interface SpeechRecognitionLike {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}

function getCtor(): SpeechRecognitionCtor | null {
  const w = window as unknown as Record<string, unknown>
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null) as SpeechRecognitionCtor | null
}

export function webSpeechAvailable(): boolean {
  return navigator.onLine && getCtor() !== null
}

/** Dengarkan sekali, kembalikan daftar transkrip alternatif (lowercase). */
export function listenOnce(lang: string, timeoutMs = 4000): Promise<string[]> {
  return new Promise((resolve) => {
    const Ctor = getCtor()
    if (!Ctor || !navigator.onLine) return resolve([])

    let settled = false
    const finish = (results: string[]) => {
      if (!settled) {
        settled = true
        resolve(results)
      }
    }

    try {
      const rec = new Ctor()
      rec.lang = lang
      rec.interimResults = false
      rec.maxAlternatives = 5
      rec.onresult = (e) => {
        const alts: string[] = []
        const result = e.results[0]
        for (let i = 0; i < result.length; i++) {
          alts.push(result[i].transcript.trim().toLowerCase())
        }
        finish(alts)
      }
      rec.onerror = () => finish([])
      rec.onend = () => finish([])
      rec.start()
      setTimeout(() => {
        try {
          rec.stop()
        } catch {
          /* sudah berhenti */
        }
        finish([])
      }, timeoutMs)
    } catch {
      finish([])
    }
  })
}

export function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  const dp = Array.from({ length: m + 1 }, (_, i) => {
    const row = new Array<number>(n + 1)
    row[0] = i
    return row
  })
  for (let j = 0; j <= n; j++) dp[0][j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
    }
  }
  return dp[m][n]
}
