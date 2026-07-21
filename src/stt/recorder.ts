import { audioContext } from '../audio/AudioManager'

let stream: MediaStream | null = null

export async function ensureMic(): Promise<boolean> {
  if (stream?.getAudioTracks().some((t) => t.readyState === 'live')) return true
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
    })
    return true
  } catch (err) {
    console.warn('mikrofon tidak tersedia:', err)
    stream = null
    return false
  }
}

/** Rekam selama durationMs, kembalikan AudioBuffer (null jika gagal). */
export async function record(durationMs = 2200): Promise<AudioBuffer | null> {
  if (!(await ensureMic()) || !stream) return null

  const recorder = new MediaRecorder(stream)
  const chunks: Blob[] = []
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data)
  }

  const done = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve()
  })
  recorder.start()
  await new Promise((r) => setTimeout(r, durationMs))
  recorder.stop()
  await done

  try {
    const blob = new Blob(chunks, { type: recorder.mimeType })
    return await audioContext().decodeAudioData(await blob.arrayBuffer())
  } catch (err) {
    console.warn('decode rekaman gagal:', err)
    return null
  }
}
