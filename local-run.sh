#!/bin/zsh
# Small-model run (8 Dec 2026): a separate Ollama server on port 11435 keeps its models on the BIG VAULT drive, then each model
# reads the preregistered seed-5 text set (60 sets x 5 printings = 300 reports) and, if it takes images, the 97 phone-style
# photos. One model at a time. Logs and a progress file in /Volumes/BIG VAULT/lifefrom-bench/logs.
cd "${0:A:h}"
V="/Volumes/BIG VAULT/lifefrom-bench"; L="$V/logs"; P="$L/progress.tsv"
export REASONING_EFFORT=none OLLAMA_HOST=127.0.0.1:11435 OLLAMA_MODELS="$V/ollama-models" OLLAMA_CONTEXT_LENGTH=16384 OLLAMA_KEEP_ALIVE=10m
# OLLAMA_BIN (9 Dec 2026): Qwen 4 35B-A3B needs Ollama 0.40.21+ and Inkling 2 Mini 0.40.17+, newer than the shared app's
# 0.40.15. Point this at a newer standalone build on the drive so the app's own server on 11434 is never touched.
O=${OLLAMA_BIN:-ollama}
curl -s localhost:11435/api/version >/dev/null || { nohup $O serve > "$L/ollama-11435.log" 2>&1 &; sleep 5; }
export API_BASE=http://localhost:11435/v1
# model tag | vision (1/0)
MODELS=(
 "medgemma2:26b|1" "medgemma2:e4b|1" "gemma4:26b|1" "gemma4:e4b|1" "qwen4:35b-a3b|1" "inkling-2-mini|1"
 "gemma4:12b|1" "gemma4:31b|1" "qwen3.8:27b|1" "granite4.2:8b|0" "molmo3:8b|1" "lfm3|0" "nemotron-3.5-bolt|0" "gpt-oss:20b|0"
)
# A follow-up run takes only the models named on the command line, e.g. ./local-run.sh "qwen4:35b-a3b|1" "inkling-2-mini:26b-a5b|1"
(( $# )) && MODELS=("$@")
for m in $MODELS; do
  tag=${m%%|*}; vis=${m##*|}
  echo "$(date '+%F %T')\t$tag\tpull" >> $P
  if ! $O pull $tag >> "$L/pull.log" 2>&1; then echo "$(date '+%F %T')\t$tag\tPULL FAILED" >> $P; continue; fi
  echo "$(date '+%F %T')\t$tag\ttext start" >> $P
  MODEL=$tag npx tsx run.mts --reader readers/openrouter.mts --n 60 --variants 5 --seed 5 --concurrency 1 > "$L/${tag//:/_}-text.log" 2>&1
  echo "$(date '+%F %T')\t$tag\ttext done ($?)" >> $P
  if [[ $vis == 1 ]]; then
    MODEL=$tag INPUT=image IMAGE_STYLE=photo npx tsx run.mts --reader readers/openrouter.mts --n 60 --variants 5 --seed 5 --only kind=lines --concurrency 1 > "$L/${tag//:/_}-photo.log" 2>&1
    echo "$(date '+%F %T')\t$tag\tphoto done ($?)" >> $P
  fi
done
echo "$(date '+%F %T')\tALL DONE" >> $P
