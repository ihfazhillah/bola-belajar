#!/usr/bin/env bash
# Encode semua wav hasil generate/kurasi ke mp3 kecil + normalisasi loudness,
# langsung ke public/audio/ (dipertahankan struktur foldernya).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/tools/build/wav"
DST="$ROOT/public/audio"

find "$SRC" -name '*.wav' | while read -r wav; do
  rel="${wav#"$SRC"/}"
  out="$DST/${rel%.wav}.mp3"
  mkdir -p "$(dirname "$out")"
  ffmpeg -y -loglevel error -i "$wav" \
    -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-18:TP=-2" \
    -ar 24000 -ac 1 -codec:a libmp3lame -q:a 6 "$out"
  echo "  $rel -> ${out#"$ROOT"/}"
done

echo "encode selesai → $DST"
du -sh "$DST"
