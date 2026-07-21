# 🎙️ Tutorial: Mengganti Suara Aplikasi

Semua suara aplikasi hanyalah **file mp3 biasa** di folder `public/audio/`. Mengganti suara = mengganti file mp3 (nama file harus sama), lalu build ulang. Tidak ada yang perlu diubah di kode.

## Peta file suara

```
public/audio/
├── alfabet/a.mp3 ... z.mp3        # nama huruf ("a", "be", "ce", ...)
├── hijaiyah/alif.mp3 ... ya.mp3   # rekaman santri tahfidz (jangan diganti TTS!)
├── kata/bola.mp3, susu.mp3, ...   # kata sehari-hari
├── komentator/gol_1.mp3, ...      # frasa komentator
└── ui/selamat_datang.mp3
```

**Daftar lengkap semua teks + mapping file: [DAFTAR-SUARA.md](./DAFTAR-SUARA.md)** (sumber mesinnya: `tools/lines.json`, dibuat otomatis dari `src/data/`).

---

## Cara 1 (paling mudah & paling disukai anak): rekam suara sendiri

Rekam suara Anda / kakaknya / anaknya sendiri dengan HP (aplikasi perekam apa saja).

1. Buka `tools/lines.json`, baca naskahnya satu per satu sambil merekam. Satu kalimat = satu file.
2. Simpan/salin rekaman ke `tools/build/wav/` mengikuti struktur foldernya, misal rekaman "Goool! Hebat sekali!" → `tools/build/wav/komentator/gol_1.wav` (format apa pun yang bisa dibaca ffmpeg: wav/m4a/mp3 — kalau bukan wav, sesuaikan `encode.sh` atau konversi dulu).
3. Jalankan encoder (merapikan volume + memotong keheningan + hasilkan mp3 ke `public/audio/`):
   ```bash
   bash tools/encode.sh
   ```
4. Build & lihat hasilnya:
   ```bash
   npm run build && npm run preview
   ```

Tidak perlu merekam semuanya sekaligus — file yang tidak diganti tetap memakai suara lama.

## Cara 2: voice cloning suara anak (Chatterbox, butuh GPU NVIDIA)

Hasil: seluruh 70 klip bahasa Indonesia dibuat ulang dengan warna suara anak dari satu rekaman referensi.

1. Rekam anak berbicara santai **15–30 detik** (cerita bebas, jelas, tanpa musik). Simpan sebagai `rekaman_anak.wav` di folder `tools/`.
2. Pasang Chatterbox (sekali saja; unduhan besar ±4 GB):
   ```bash
   cd tools
   uv pip install --python .venv/bin/python chatterbox-tts
   ```
3. Generate semua klip dengan suara hasil cloning:
   ```bash
   .venv/bin/python generate_id_audio.py --engine chatterbox --voice-ref rekaman_anak.wav
   bash encode.sh
   ```
4. `npm run build && npm run preview`

Coba dulu satu kategori biar cepat: tambah `--only komentator` pada perintah generate.

## Cara 3: ganti suara TTS placeholder (Piper, tanpa GPU)

Suara sekarang berasal dari Piper voice `id_ID-news_tts-medium`. Untuk regenerate (mis. setelah menambah kata baru di `src/data/words.ts`):

```bash
node --experimental-strip-types tools/export_lines.ts   # perbarui lines.json
cd tools
.venv/bin/python generate_id_audio.py                    # semua, atau --only kata/
bash encode.sh
```

---

## Menambah kata/frasa baru

1. Tambahkan di `src/data/words.ts` (kata) atau `src/data/phrases.ts` (frasa komentator).
2. Jalankan langkah Cara 3 (export → generate → encode) atau rekam manual ala Cara 1.
3. Build ulang. Selesai — service worker otomatis meng-cache file barunya.

## Catatan hijaiyah

File `public/audio/hijaiyah/` adalah rekaman manusia asli (santri tahfidz, dataset [Reinjin](https://huggingface.co/datasets/Reinjin/Pelafalan_Huruf_Hijaiyah), lisensi AFL-3.0) supaya makhraj-nya benar. **Jangan diganti dengan TTS.** Kalau mau suara lain (mis. ustadz keluarga sendiri), rekam langsung per huruf dengan harakat fathah, simpan ke `tools/build/wav/hijaiyah/<id>.wav` (id: alif, ba, ta, tsa, jim, ha, kho, dal, dzal, ro, za, sin, syin, shod, dhod, tho, zho, ain, ghoin, fa, qof, kaf, lam, mim, nun, wawu, haa, ya), lalu `bash tools/encode.sh`.
