# ⚽ Bola Belajar

PWA edukasi untuk anak 3-4 tahun: belajar huruf **alfabet Indonesia** dan **hijaiyah** lewat pertandingan sepak bola kartun. 100% statis (bisa di-host di GitHub Pages), offline penuh setelah dipasang, tanpa server dan tanpa iklan.

## Mini-game

| Mode | Deskripsi |
|---|---|
| 🥅 Tendangan Penalti | Tendang bola ke sudut gawang berhuruf yang disebut komentator |
| 🤝 Oper ke Teman | Oper bola ke pemain yang memegang papan huruf yang benar |
| 🎤 Komentator Cilik | Sebutkan huruf di papan skor lewat mikrofon → gol! (STT offline, sangat pemaaf, tidak pernah "gagal") |
| ✨ Line-up Pemain | Perkenalan pemain hijaiyah ala starting line-up, stadion malam |
| 📺 Kata di Layar | Layar stadion mengeja kata sehari-hari huruf demi huruf |

Dunia alfabet = stadion siang; dunia hijaiyah = stadion malam. Progres tersimpan lokal (stiker huruf, gol, piala, warna jersey).

## Pengembangan

```bash
npm install
npm run dev       # dev server
npm run build     # build produksi + service worker (precache semua audio)
npm run preview   # uji hasil build
```

## Mengganti suara

Panduan langkah demi langkah (rekam sendiri / voice cloning / TTS): **[TUTORIAL-SUARA.md](./TUTORIAL-SUARA.md)**

## Pipeline audio (`tools/`)

Semua suara adalah file mp3 statis di `public/audio/` — tidak ada TTS saat runtime.

```bash
cd tools && uv venv .venv --python 3.12
uv pip install --python .venv/bin/python piper-tts datasets soundfile

# 1. ekspor naskah dari src/data → tools/lines.json
node --experimental-strip-types tools/export_lines.ts

# 2a. suara Indonesia placeholder (Piper, CPU)
.venv/bin/python generate_id_audio.py

# 2b. NANTI: suara anak via voice cloning (Chatterbox, butuh GPU)
#     rekam anak membaca beberapa kalimat → simpan sebagai wav →
uv pip install --python .venv/bin/python chatterbox-tts
.venv/bin/python generate_id_audio.py --engine chatterbox --voice-ref rekaman_anak.wav

# 3. hijaiyah: kurasi rekaman asli santri tahfidz (dataset HF Reinjin, AFL-3.0)
.venv/bin/python curate_hijaiyah.py

# 4. encode ke mp3 + normalisasi loudness → public/audio/
bash encode.sh
```

Sumber suara hijaiyah: dataset [Reinjin/Pelafalan_Huruf_Hijaiyah](https://huggingface.co/datasets/Reinjin/Pelafalan_Huruf_Hijaiyah) (rekaman santri Pondok Tahfidz Yanbu'ul Qur'an Kudus — makhraj asli, bukan sintesis).

## Pengecekan ucapan (STT) — offline

Kosakata tertutup (nama huruf), jadi tidak perlu model ASR besar:
`getUserMedia` → MFCC ([Meyda](https://meyda.js.org/)) → DTW terhadap klip referensi huruf vs beberapa huruf pengecoh. Kalau online + Chrome, Web Speech API (`id-ID`, hijaiyah juga `ar-SA`) dipakai sebagai sinyal tambahan. Threshold sengaja sangat longgar: percobaan kedua selalu berujung gol — untuk umur 3-4 tahun, pengecekan adalah pemicu perayaan, bukan penilaian.

## Deploy ke GitHub Pages

1. Buat repo GitHub (mis. `bola-belajar`), push kode ini ke branch `main`.
2. Di **Settings → Pages**, pilih source **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan build (dengan `BASE_PATH=/<nama-repo>/`) dan deploy otomatis setiap push.
4. Buka URL Pages di HP → tombol **📲 Pasang di HP** → aplikasi terpasang dan jalan offline (uji dengan mode pesawat).
