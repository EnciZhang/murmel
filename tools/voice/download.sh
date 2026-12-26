#!/bin/sh
# Fetches the Supertonic 3 speech model (about 400 MB). Safe to run again: finished files are kept, partial ones resume.
cd "$(dirname "$0")" && mkdir -p model/onnx model/voice_styles
B=https://huggingface.co/Supertone/supertonic-3/resolve/main
for f in LICENSE voice_styles/F1.json voice_styles/F2.json voice_styles/F3.json voice_styles/F4.json voice_styles/F5.json voice_styles/M1.json voice_styles/M2.json voice_styles/M3.json onnx/tts.json onnx/unicode_indexer.json onnx/duration_predictor.onnx onnx/text_encoder.onnx onnx/vector_estimator.onnx onnx/vocoder.onnx; do
  [ -f "model/$f.ok" ] && continue
  n=0
  until curl -sfL -C - --speed-limit 5000 --speed-time 20 -o "model/$f" "$B/$f"; do
    n=$((n+1)); [ $n -ge 60 ] && echo "gave up on $f" && exit 1
    # A finished file makes the server refuse to resume: compare sizes instead.
    want=$(curl -sIL -m 20 "$B/$f" | tr -d '\r' | awk 'tolower($1)=="content-length:"{s=$2} END{print s}')
    [ -n "$want" ] && [ "$(wc -c < "model/$f")" = "$want" ] && break
    sleep 2
  done
  touch "model/$f.ok"; echo "got $f"
done
echo done
