import Meyda from 'meyda'

export const STT_SAMPLE_RATE = 16000
const FRAME_SIZE = 512
const HOP_SIZE = 256
const N_MFCC = 13

/** Resample AudioBuffer apa pun ke mono 16 kHz. */
export async function toMono16k(buffer: AudioBuffer): Promise<Float32Array> {
  const length = Math.ceil((buffer.duration || 0.01) * STT_SAMPLE_RATE)
  const offline = new OfflineAudioContext(1, Math.max(length, FRAME_SIZE), STT_SAMPLE_RATE)
  const src = offline.createBufferSource()
  src.buffer = buffer
  src.connect(offline.destination)
  src.start()
  const rendered = await offline.startRendering()
  return rendered.getChannelData(0).slice()
}

function rms(frame: Float32Array): number {
  let sum = 0
  for (let i = 0; i < frame.length; i++) sum += frame[i] * frame[i]
  return Math.sqrt(sum / frame.length)
}

export interface MfccResult {
  /** deret vektor MFCC hanya dari frame bersuara */
  frames: number[][]
  /** RMS puncak seluruh rekaman — untuk deteksi "tidak ada suara" */
  peakRms: number
}

/**
 * Ekstrak deret MFCC dari sinyal mono 16 kHz.
 * Frame sunyi (di bawah 15% RMS puncak) dibuang supaya DTW membandingkan
 * ucapan dengan ucapan, bukan keheningan.
 */
export function extractMfcc(signal: Float32Array): MfccResult {
  Meyda.sampleRate = STT_SAMPLE_RATE
  Meyda.bufferSize = FRAME_SIZE

  const frames: number[][] = []
  const energies: number[] = []
  let peakRms = 0

  for (let start = 0; start + FRAME_SIZE <= signal.length; start += HOP_SIZE) {
    const frame = signal.subarray(start, start + FRAME_SIZE)
    const energy = rms(frame)
    peakRms = Math.max(peakRms, energy)
    const mfcc = Meyda.extract('mfcc', frame) as number[] | null
    if (mfcc) {
      frames.push(mfcc.slice(0, N_MFCC))
      energies.push(energy)
    }
  }

  const threshold = peakRms * 0.15
  const voiced = frames.filter((_, i) => energies[i] >= threshold)
  return { frames: voiced.length >= 4 ? voiced : frames, peakRms }
}

export async function mfccOfBuffer(buffer: AudioBuffer): Promise<MfccResult> {
  return extractMfcc(await toMono16k(buffer))
}
