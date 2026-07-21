import { loadBuffer } from '../audio/AudioManager'
import type { Letter, World } from '../data/letters'
import { audioKey, lettersOf } from '../data/letters'
import { dtwDistance } from './dtw'
import { mfccOfBuffer } from './mfcc'
import { levenshtein, listenOnce, webSpeechAvailable } from './webspeech'

export type MatchVerdict = 'strong' | 'ok' | 'no' | 'silent'

const mfccCache = new Map<string, number[][]>()

async function referenceMfcc(world: World, letter: Letter): Promise<number[][] | null> {
  const key = audioKey(world, letter)
  const cached = mfccCache.get(key)
  if (cached) return cached
  const buf = await loadBuffer(key)
  if (!buf) return null
  const { frames } = await mfccOfBuffer(buf)
  mfccCache.set(key, frames)
  return frames
}

/**
 * Cek apakah rekaman anak "kira-kira" menyebut huruf target.
 * Pendekatan: DTW MFCC rekaman vs klip referensi target dan beberapa
 * huruf pengecoh — target diterima bila termasuk yang paling mirip.
 * Sengaja SANGAT longgar: false negative jauh lebih buruk daripada
 * false positive untuk anak 3-4 tahun.
 */
export async function matchRecording(
  recording: AudioBuffer,
  world: World,
  target: Letter,
  decoys?: Letter[],
): Promise<MatchVerdict> {
  const { frames, peakRms } = await mfccOfBuffer(recording)
  if (peakRms < 0.01 || frames.length < 4) return 'silent'

  const others = (decoys ?? lettersOf(world).filter((l) => l.id !== target.id)).slice(0, 5)
  const targetRef = await referenceMfcc(world, target)
  if (!targetRef) return 'ok' // referensi hilang → jangan pernah menghukum anak

  const targetDist = dtwDistance(frames, targetRef)
  const decoyDists: number[] = []
  for (const d of others) {
    const ref = await referenceMfcc(world, d)
    if (ref) decoyDists.push(dtwDistance(frames, ref))
  }

  if (decoyDists.length === 0) return 'ok'
  const beaten = decoyDists.filter((d) => targetDist <= d).length
  const ratio = beaten / decoyDists.length

  if (ratio >= 0.8) return 'strong'
  if (ratio >= 0.4) return 'ok'
  return 'no'
}

/** Sinyal tambahan online: transkrip Web Speech cocok dengan accept-list? */
export async function webSpeechCheck(world: World, target: Letter): Promise<boolean | null> {
  if (!webSpeechAvailable()) return null
  const langs = world === 'hijaiyah' ? ['id-ID', 'ar-SA'] : ['id-ID']
  const results = await Promise.all(langs.map((lang) => listenOnce(lang)))
  const transcripts = results.flat()
  if (transcripts.length === 0) return null

  const words = transcripts.flatMap((t) => t.split(/\s+/)).filter(Boolean)
  return words.some((w) =>
    target.accept.some((acc) => levenshtein(w, acc) <= Math.max(1, Math.floor(acc.length / 2))),
  )
}
