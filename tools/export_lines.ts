/**
 * Ekspor semua naskah audio dari src/data ke tools/lines.json.
 * Jalankan: node --experimental-strip-types tools/export_lines.ts
 */
import { writeFileSync } from 'node:fs'
import { ALFABET } from '../src/data/letters.ts'
import { PHRASES } from '../src/data/phrases.ts'
import { WORDS } from '../src/data/words.ts'

const lines: Record<string, string> = {}

for (const [key, text] of Object.entries(PHRASES)) lines[key] = text
for (const letter of ALFABET) lines[`alfabet/${letter.id}`] = letter.name
for (const word of WORDS) lines[`kata/${word.id}`] = word.text

writeFileSync(new URL('./lines.json', import.meta.url), JSON.stringify(lines, null, 2))
console.log(`ditulis ${Object.keys(lines).length} baris ke tools/lines.json`)
