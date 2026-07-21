import { useSyncExternalStore } from 'react'
import type { World } from '../data/letters'

export interface Progress {
  /** total gol per dunia */
  goals: Record<World, number>
  /** id huruf yang sudah pernah dijawab benar (stiker) */
  stickers: Record<World, string[]>
  /** jumlah piala (musim selesai) */
  trophies: number
  /** warna jersey pilihan anak */
  jersey: string
  /** nama anak (opsional, untuk personalisasi urutan huruf) */
  childName: string
}

const KEY = 'bola-belajar-progress-v1'

const DEFAULT: Progress = {
  goals: { alfabet: 0, hijaiyah: 0 },
  stickers: { alfabet: [], hijaiyah: [] },
  trophies: 0,
  jersey: '#e63946',
  childName: '',
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...DEFAULT, ...JSON.parse(raw) }
  } catch {
    /* korup → mulai baru */
  }
  return DEFAULT
}

let state: Progress = load()
const listeners = new Set<() => void>()

function set(next: Progress): void {
  state = next
  localStorage.setItem(KEY, JSON.stringify(next))
  listeners.forEach((l) => l())
}

export function addGoal(world: World, letterId: string): void {
  const stickers = state.stickers[world].includes(letterId)
    ? state.stickers[world]
    : [...state.stickers[world], letterId]
  set({
    ...state,
    goals: { ...state.goals, [world]: state.goals[world] + 1 },
    stickers: { ...state.stickers, [world]: stickers },
  })
}

export function addTrophy(): void {
  set({ ...state, trophies: state.trophies + 1 })
}

export function setJersey(color: string): void {
  set({ ...state, jersey: color })
}

export function setChildName(name: string): void {
  set({ ...state, childName: name })
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
  )
}
