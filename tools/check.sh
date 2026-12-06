#!/usr/bin/env bash
# Проверка синтаксиса главного скрипта игры.
cd "$(dirname "$0")/.."
python3 -c "
import re;h=open('index.html',encoding='utf8').read()
s=re.findall(r'<script>(.*?)</script>',h,re.S)
open('/tmp/korona-chk.js','w',encoding='utf8').write(max(s,key=len))" && node --check /tmp/korona-chk.js && echo "синтаксис в порядке"
