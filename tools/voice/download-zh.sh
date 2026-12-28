#!/bin/sh
# Fetches the Kokoro 82M v1.1-zh speech model for Chinese (about 340 MB, Apache 2.0). Safe to run again: it resumes.
cd "$(dirname "$0")" && mkdir -p model/zh
B=https://huggingface.co/onnx-community/Kokoro-82M-v1.1-zh-ONNX/resolve/main
for f in config.json tokenizer.json voices/zf_001.bin voices/zm_010.bin onnx/model.onnx; do
  o="model/zh/$(basename "$f")"
  [ -f "$o.ok" ] && continue
  want=$(curl -sIL -m 20 "$B/$f" | tr -d '\r' | awk 'tolower($1)=="content-length:"{s=$2} END{print s}')
  n=0
  until [ -n "$want" ] && [ -f "$o" ] && [ "$(wc -c < "$o")" -eq "$want" ]; do
    n=$((n+1)); [ $n -ge 60 ] && echo "gave up on $f" && exit 1
    curl -sfL -C - --speed-limit 5000 --speed-time 20 -o "$o" "$B/$f" || sleep 2
    [ -n "$want" ] || want=$(curl -sIL -m 20 "$B/$f" | tr -d '\r' | awk 'tolower($1)=="content-length:"{s=$2} END{print s}')
  done
  touch "$o.ok"; echo "got $f"
done
echo done
