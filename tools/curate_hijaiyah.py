#!/usr/bin/env python3
"""Kurasi klip hijaiyah dari dataset HF Reinjin/Pelafalan_Huruf_Hijaiyah (AFL-3.0).

Dataset berupa dataset.zip berisi folder per kelas ("01. alif_fathah/", ...,
"76. Ha_fathah/"). Skrip ini memilih satu klip fathah per huruf (28 huruf):
klip berukuran paling dekat median kelasnya (proxy durasi — menghindari
klip terpotong atau kepanjangan), lalu menulisnya ke tools/build/wav/hijaiyah/.

Jalankan: python tools/curate_hijaiyah.py   → lalu: bash tools/encode.sh
"""

import statistics
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "build" / "wav" / "hijaiyah"

# id huruf kita → nama folder kelas fathah di dataset
LETTER_TO_CLASS = {
    "alif": "alif_fathah",
    "ba": "ba_fathah",
    "ta": "ta_fathah",
    "tsa": "tsa_fathah",
    "jim": "jim_fathah",
    "ha": "hah_fathah",      # ح
    "kho": "kha_fathah",     # خ
    "dal": "dal_fathah",
    "dzal": "dzal_fathah",
    "ro": "ra_fathah",
    "za": "zay_fathah",
    "sin": "sin_fathah",
    "syin": "shin_fathah",
    "shod": "sad_fathah",
    "dhod": "dad_fathah",
    "tho": "tah_fathah",
    "zho": "zah_fathah",
    "ain": "ain_fathah",
    "ghoin": "ghaiin_fathah",
    "fa": "fa_fathah",
    "qof": "qaf_fathah",
    "kaf": "kaf_fathah",
    "lam": "lam_fathah",
    "mim": "mim_fathah",
    "nun": "nun_fathah",
    "wawu": "waw_fathah",
    "haa": "Ha_fathah",      # ه (kapital di dataset)
    "ya": "ya_fathah",
}


def main() -> None:
    from huggingface_hub import hf_hub_download

    zip_path = hf_hub_download(
        "Reinjin/Pelafalan_Huruf_Hijaiyah", "dataset.zip", repo_type="dataset"
    )

    OUT.mkdir(parents=True, exist_ok=True)
    missing = []
    with zipfile.ZipFile(zip_path) as zf:
        infos = [i for i in zf.infolist() if i.filename.endswith(".wav")]
        for letter_id, class_name in LETTER_TO_CLASS.items():
            clips = [i for i in infos if f". {class_name}/" in i.filename]
            if not clips:
                missing.append(letter_id)
                continue
            median_size = statistics.median(i.file_size for i in clips)
            best = min(clips, key=lambda i: abs(i.file_size - median_size))
            (OUT / f"{letter_id}.wav").write_bytes(zf.read(best))
            print(f"  {letter_id}: {best.filename} ({len(clips)} klip di kelas)")

    if missing:
        raise SystemExit(f"kelas tidak ditemukan untuk: {', '.join(missing)}")
    print("\nsemua 28 huruf terkurasi. lanjutkan: bash tools/encode.sh")


if __name__ == "__main__":
    main()
