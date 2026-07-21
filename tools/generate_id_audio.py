#!/usr/bin/env python3
"""Generate semua audio bahasa Indonesia dari tools/lines.json.

Dua mode:
  - Piper (default, CPU, cepat) — suara dewasa 'id_ID-news_tts-medium' sebagai placeholder.
      python tools/generate_id_audio.py
  - Chatterbox voice cloning (GPU) — clone dari rekaman referensi suara anak.
      python tools/generate_id_audio.py --engine chatterbox --voice-ref rekaman_anak.wav

Output: tools/build/wav/<key>.wav — lalu jalankan tools/encode.sh untuk
mengubahnya menjadi public/audio/<key>.mp3.
"""

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BUILD = ROOT / "build" / "wav"


def load_lines() -> dict[str, str]:
    with open(ROOT / "lines.json", encoding="utf-8") as f:
        return json.load(f)


def gen_piper(lines: dict[str, str], voice: str) -> None:
    from piper import PiperVoice, SynthesisConfig
    import wave

    model_dir = ROOT / "build" / "piper"
    model_dir.mkdir(parents=True, exist_ok=True)
    onnx = model_dir / f"{voice}.onnx"
    if not onnx.exists():
        print(f"mengunduh voice {voice} ...")
        from piper.download_voices import download_voice

        download_voice(voice, model_dir)

    tts = PiperVoice.load(str(onnx))
    # sedikit lebih lambat & ekspresif untuk anak-anak
    cfg = SynthesisConfig(length_scale=1.15)

    for key, text in lines.items():
        out = BUILD / f"{key}.wav"
        out.parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(out), "wb") as wf:
            tts.synthesize_wav(text, wf, syn_config=cfg)
        print(f"  piper: {key}")


def gen_chatterbox(lines: dict[str, str], voice_ref: str | None) -> None:
    import torch
    import torchaudio
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS

    device = "cuda" if torch.cuda.is_available() else "cpu"
    print(f"memuat Chatterbox Indonesia di {device} ...")
    model = ChatterboxMultilingualTTS.from_pretrained(device=device)

    kwargs = {"language_id": "id"}
    if voice_ref:
        kwargs["audio_prompt_path"] = voice_ref

    for key, text in lines.items():
        out = BUILD / f"{key}.wav"
        out.parent.mkdir(parents=True, exist_ok=True)
        wav = model.generate(text, **kwargs)
        torchaudio.save(str(out), wav, model.sr)
        print(f"  chatterbox: {key}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--engine", choices=["piper", "chatterbox"], default="piper")
    parser.add_argument("--voice", default="id_ID-news_tts-medium", help="voice Piper")
    parser.add_argument("--voice-ref", help="wav referensi suara anak (Chatterbox)")
    parser.add_argument("--only", help="hanya key yang mengandung substring ini")
    args = parser.parse_args()

    lines = load_lines()
    if args.only:
        lines = {k: v for k, v in lines.items() if args.only in k}
    if not lines:
        sys.exit("tidak ada baris untuk digenerate")

    BUILD.mkdir(parents=True, exist_ok=True)
    print(f"generate {len(lines)} klip dengan {args.engine} ...")
    if args.engine == "piper":
        gen_piper(lines, args.voice)
    else:
        gen_chatterbox(lines, args.voice_ref)
    print("selesai. lanjutkan dengan: bash tools/encode.sh")


if __name__ == "__main__":
    main()
