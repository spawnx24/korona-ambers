#!/usr/bin/env bash
# Собирает play.html (index.html в полной HTML-обёртке) для запуска локально и в тестах.
cd "$(dirname "$0")/.."
python3 - <<'PY'
h=open('index.html',encoding='utf8').read()
open('play.html','w',encoding='utf8').write('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"></head><body>\n'+h+'\n</body></html>')
PY
echo "play.html готов"
