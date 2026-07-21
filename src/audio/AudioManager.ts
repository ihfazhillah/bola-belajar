/**
 * Pemutar audio berbasis Web Audio API.
 * Semua klip adalah file statis pendek di public/audio/<key>.mp3 —
 * di-decode sekali lalu di-cache sebagai AudioBuffer agar pemutaran instan.
 */

let ctx: AudioContext | null = null
const buffers = new Map<string, AudioBuffer>()
const pending = new Map<string, Promise<AudioBuffer | null>>()

export function audioContext(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function urlFor(key: string): string {
  return `${import.meta.env.BASE_URL}audio/${key}.mp3`
}

export async function loadBuffer(key: string): Promise<AudioBuffer | null> {
  const cached = buffers.get(key)
  if (cached) return cached
  const inflight = pending.get(key)
  if (inflight) return inflight

  const promise = (async () => {
    try {
      const res = await fetch(urlFor(key))
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = await audioContext().decodeAudioData(await res.arrayBuffer())
      buffers.set(key, buf)
      return buf
    } catch (err) {
      console.warn(`audio "${key}" gagal dimuat:`, err)
      return null
    } finally {
      pending.delete(key)
    }
  })()
  pending.set(key, promise)
  return promise
}

export function preload(keys: string[]): void {
  for (const key of keys) void loadBuffer(key)
}

let current: AudioBufferSourceNode | null = null

export function stopAll(): void {
  try {
    current?.stop()
  } catch {
    /* sudah berhenti */
  }
  current = null
}

/** Putar satu klip; resolve saat selesai. */
export async function play(key: string): Promise<void> {
  const buf = await loadBuffer(key)
  if (!buf) return
  const context = audioContext()
  return new Promise((resolve) => {
    const src = context.createBufferSource()
    src.buffer = buf
    src.connect(context.destination)
    src.onended = () => {
      if (current === src) current = null
      resolve()
    }
    stopAll()
    current = src
    src.start()
  })
}

/** Putar beberapa klip berurutan (mis. "Tendang ke huruf..." + "be"). */
export async function playSequence(keys: string[], gapMs = 120): Promise<void> {
  for (let i = 0; i < keys.length; i++) {
    if (i > 0 && gapMs > 0) await new Promise((r) => setTimeout(r, gapMs))
    await play(keys[i])
  }
}
