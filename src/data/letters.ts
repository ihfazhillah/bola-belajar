export type World = 'alfabet' | 'hijaiyah'

export interface Letter {
  /** id unik, juga nama file audio: public/audio/<world>/<id>.mp3 */
  id: string
  /** yang ditampilkan di layar (huruf besar / glyph Arab) */
  glyph: string
  /** nama huruf yang diucapkan */
  name: string
  /** accept-list fuzzy untuk Web Speech (lowercase) */
  accept: string[]
}

export const ALFABET: Letter[] = [
  { id: 'a', glyph: 'A', name: 'a', accept: ['a', 'ah', 'aa'] },
  { id: 'b', glyph: 'B', name: 'be', accept: ['be', 'b', 'beh', 'bee', 'bek'] },
  { id: 'c', glyph: 'C', name: 'ce', accept: ['ce', 'c', 'ceh', 'se', 'che'] },
  { id: 'd', glyph: 'D', name: 'de', accept: ['de', 'd', 'deh'] },
  { id: 'e', glyph: 'E', name: 'e', accept: ['e', 'eh', 'ee'] },
  { id: 'f', glyph: 'F', name: 'ef', accept: ['ef', 'f', 'ep', 'eff'] },
  { id: 'g', glyph: 'G', name: 'ge', accept: ['ge', 'g', 'geh'] },
  { id: 'h', glyph: 'H', name: 'ha', accept: ['ha', 'h', 'hah'] },
  { id: 'i', glyph: 'I', name: 'i', accept: ['i', 'ih', 'ii'] },
  { id: 'j', glyph: 'J', name: 'je', accept: ['je', 'j', 'jeh'] },
  { id: 'k', glyph: 'K', name: 'ka', accept: ['ka', 'k', 'kah'] },
  { id: 'l', glyph: 'L', name: 'el', accept: ['el', 'l', 'elle'] },
  { id: 'm', glyph: 'M', name: 'em', accept: ['em', 'm', 'emm'] },
  { id: 'n', glyph: 'N', name: 'en', accept: ['en', 'n', 'enn'] },
  { id: 'o', glyph: 'O', name: 'o', accept: ['o', 'oh', 'oo'] },
  { id: 'p', glyph: 'P', name: 'pe', accept: ['pe', 'p', 'peh'] },
  { id: 'q', glyph: 'Q', name: 'ki', accept: ['ki', 'q', 'qi', 'kiu'] },
  { id: 'r', glyph: 'R', name: 'er', accept: ['er', 'r', 'err'] },
  { id: 's', glyph: 'S', name: 'es', accept: ['es', 's', 'ess'] },
  { id: 't', glyph: 'T', name: 'te', accept: ['te', 't', 'teh'] },
  { id: 'u', glyph: 'U', name: 'u', accept: ['u', 'uh', 'uu'] },
  { id: 'v', glyph: 'V', name: 've', accept: ['ve', 'v', 'fe', 'veh'] },
  { id: 'w', glyph: 'W', name: 'we', accept: ['we', 'w', 'weh'] },
  { id: 'x', glyph: 'X', name: 'eks', accept: ['eks', 'x', 'ex', 'eks'] },
  { id: 'y', glyph: 'Y', name: 'ye', accept: ['ye', 'y', 'yeh'] },
  { id: 'z', glyph: 'Z', name: 'zet', accept: ['zet', 'z', 'set', 'zed'] },
]

export const HIJAIYAH: Letter[] = [
  { id: 'alif', glyph: 'ا', name: 'alif', accept: ['alif', 'alip', 'a'] },
  { id: 'ba', glyph: 'ب', name: 'ba', accept: ['ba', 'bah'] },
  { id: 'ta', glyph: 'ت', name: 'ta', accept: ['ta', 'tah'] },
  { id: 'tsa', glyph: 'ث', name: 'tsa', accept: ['tsa', 'sa', 'ca'] },
  { id: 'jim', glyph: 'ج', name: 'jim', accept: ['jim', 'jin', 'jem'] },
  { id: 'ha', glyph: 'ح', name: 'ha', accept: ['ha', 'kha', 'hah'] },
  { id: 'kho', glyph: 'خ', name: 'kho', accept: ['kho', 'ho', 'kha', 'ko'] },
  { id: 'dal', glyph: 'د', name: 'dal', accept: ['dal', 'dal', 'da'] },
  { id: 'dzal', glyph: 'ذ', name: 'dzal', accept: ['dzal', 'zal', 'jal'] },
  { id: 'ro', glyph: 'ر', name: 'ro', accept: ['ro', 'ra', 'roh'] },
  { id: 'za', glyph: 'ز', name: 'za', accept: ['za', 'ja', 'zah'] },
  { id: 'sin', glyph: 'س', name: 'sin', accept: ['sin', 'sing', 'sen'] },
  { id: 'syin', glyph: 'ش', name: 'syin', accept: ['syin', 'sin', 'shin'] },
  { id: 'shod', glyph: 'ص', name: 'shod', accept: ['shod', 'sod', 'sot'] },
  { id: 'dhod', glyph: 'ض', name: 'dhod', accept: ['dhod', 'dod', 'dot'] },
  { id: 'tho', glyph: 'ط', name: 'tho', accept: ['tho', 'to', 'toh'] },
  { id: 'zho', glyph: 'ظ', name: 'zho', accept: ['zho', 'zo', 'jo'] },
  { id: 'ain', glyph: 'ع', name: 'ain', accept: ['ain', 'ngain', 'in'] },
  { id: 'ghoin', glyph: 'غ', name: 'ghoin', accept: ['ghoin', 'goin', 'gain'] },
  { id: 'fa', glyph: 'ف', name: 'fa', accept: ['fa', 'pa', 'fah'] },
  { id: 'qof', glyph: 'ق', name: 'qof', accept: ['qof', 'kof', 'kop'] },
  { id: 'kaf', glyph: 'ك', name: 'kaf', accept: ['kaf', 'kap', 'ka'] },
  { id: 'lam', glyph: 'ل', name: 'lam', accept: ['lam', 'lam', 'la'] },
  { id: 'mim', glyph: 'م', name: 'mim', accept: ['mim', 'min', 'mem'] },
  { id: 'nun', glyph: 'ن', name: 'nun', accept: ['nun', 'noon', 'nung'] },
  { id: 'wawu', glyph: 'و', name: 'wawu', accept: ['wawu', 'wau', 'wow'] },
  { id: 'haa', glyph: 'ه', name: 'ha', accept: ['ha', 'hah', 'haa'] },
  { id: 'ya', glyph: 'ي', name: 'ya', accept: ['ya', 'yah', 'ia'] },
]

export function lettersOf(world: World): Letter[] {
  return world === 'alfabet' ? ALFABET : HIJAIYAH
}

/** kelompok "musim liga": 5-6 huruf per level */
export function seasonsOf(world: World): Letter[][] {
  const letters = lettersOf(world)
  const size = world === 'alfabet' ? 6 : 6
  const seasons: Letter[][] = []
  for (let i = 0; i < letters.length; i += size) {
    seasons.push(letters.slice(i, i + size))
  }
  return seasons
}

export function audioKey(world: World, letter: Letter): string {
  return `${world}/${letter.id}`
}
