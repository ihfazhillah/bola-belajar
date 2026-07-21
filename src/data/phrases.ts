/**
 * Frasa komentator/UI. Kunci = path audio relatif tanpa ekstensi
 * (public/audio/<key>.mp3). Teks dipakai tools/generate_id_audio.py
 * sebagai naskah TTS — satu sumber kebenaran.
 */
export const PHRASES = {
  'ui/selamat_datang': 'Selamat datang di Bola Belajar!',
  'ui/pilih_permainan': 'Ayo pilih permainan!',
  'komentator/ayo_main': 'Ayo kita main bola!',
  'komentator/tendang_ke': 'Tendang bola ke huruf...',
  'komentator/oper_ke': 'Oper bolanya ke pemain huruf...',
  'komentator/sebutkan': 'Lihat papan skor! Sebutkan huruf ini!',
  'komentator/dengarkan': 'Dengarkan baik-baik ya!',
  'komentator/gol_1': 'Goooool! Hebat sekali!',
  'komentator/gol_2': 'Gol yang luar biasa!',
  'komentator/gol_3': 'Dia menendang... dan goooool!',
  'komentator/gol_salto': 'Wow! Gol salto! Luar biasa!',
  'komentator/hampir_1': 'Wah, hampir! Coba lagi ya!',
  'komentator/hampir_2': 'Hup! Ditangkap kiper. Ayo coba sekali lagi!',
  'komentator/direbut': 'Aduh, bolanya direbut! Tidak apa-apa, coba lagi!',
  'komentator/hebat_1': 'Hebat!',
  'komentator/hebat_2': 'Keren sekali!',
  'komentator/hebat_3': 'Kamu pintar!',
  'komentator/ini_huruf': 'Ini huruf...',
  'komentator/untuk': 'untuk',
  'komentator/lineup': 'Inilah para pemain kita malam ini!',
  'komentator/nomor_punggung': 'Dengan nomor punggung... huruf...',
  'komentator/istirahat': 'Saatnya istirahat! Ayo lihat layar stadion!',
  'komentator/piala': 'Selamat! Kamu mendapatkan piala!',
  'komentator/mic_siap': 'Bicara yang keras ya, aku mendengarkan!',
} as const

export type PhraseKey = keyof typeof PHRASES

const GOL_KEYS: PhraseKey[] = ['komentator/gol_1', 'komentator/gol_2', 'komentator/gol_3']
const HAMPIR_KEYS: PhraseKey[] = ['komentator/hampir_1', 'komentator/hampir_2']
const HEBAT_KEYS: PhraseKey[] = [
  'komentator/hebat_1',
  'komentator/hebat_2',
  'komentator/hebat_3',
]

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export const randomGol = () => pick(GOL_KEYS)
export const randomHampir = () => pick(HAMPIR_KEYS)
export const randomHebat = () => pick(HEBAT_KEYS)
