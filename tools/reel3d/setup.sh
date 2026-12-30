#!/bin/bash
# Installa tutto quello che serve (circa 1 minuto). Eseguire una volta per sessione.
set -e; cd "$(dirname "$0")"
npm i --no-audit --no-fund >/dev/null
pip install --break-system-packages -q sherpa-onnx soundfile numpy scipy 2>/dev/null
M=sherpa-onnx-supertonic-3-tts-int8-2026-05-11; mkdir -p model
[ -d model/$M ] || { curl -sSL --retry 3 -o model/m.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$M.tar.bz2; tar xjf model/m.tar.bz2 -C model; rm model/m.tar.bz2; }
W=sherpa-onnx-whisper-turbo
[ -d model/$W ] || { curl -sSL --retry 3 -o model/w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$W.tar.bz2; tar xjf model/w.tar.bz2 -C model; rm model/w.tar.bz2; }
echo pronto
