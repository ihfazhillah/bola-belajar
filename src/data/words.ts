export interface Word {
  /** id unik, juga nama file audio: public/audio/kata/<id>.mp3 */
  id: string
  text: string
  emoji: string
}

export const WORDS: Word[] = [
  { id: 'bola', text: 'bola', emoji: '⚽' },
  { id: 'sepatu', text: 'sepatu', emoji: '👟' },
  { id: 'baju', text: 'baju', emoji: '👕' },
  { id: 'topi', text: 'topi', emoji: '🧢' },
  { id: 'susu', text: 'susu', emoji: '🥛' },
  { id: 'roti', text: 'roti', emoji: '🍞' },
  { id: 'apel', text: 'apel', emoji: '🍎' },
  { id: 'pisang', text: 'pisang', emoji: '🍌' },
  { id: 'ayam', text: 'ayam', emoji: '🐔' },
  { id: 'kucing', text: 'kucing', emoji: '🐱' },
  { id: 'ikan', text: 'ikan', emoji: '🐟' },
  { id: 'mata', text: 'mata', emoji: '👀' },
  { id: 'tangan', text: 'tangan', emoji: '✋' },
  { id: 'kaki', text: 'kaki', emoji: '🦶' },
  { id: 'buku', text: 'buku', emoji: '📖' },
  { id: 'mobil', text: 'mobil', emoji: '🚗' },
  { id: 'rumah', text: 'rumah', emoji: '🏠' },
  { id: 'bintang', text: 'bintang', emoji: '⭐' },
  { id: 'bulan', text: 'bulan', emoji: '🌙' },
  { id: 'matahari', text: 'matahari', emoji: '☀️' },
]
