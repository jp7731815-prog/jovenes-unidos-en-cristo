#!/bin/bash
# Abre la pantalla en Chrome y confirma que arranca sin errores
timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --virtual-time-budget=6000 --dump-dom "file://$PWD/pantalla/index.html" > /tmp/p.html 2>/dev/null
grep -q 'data-listo="1"' /tmp/p.html || { echo "::error::Hay un error en fuente/ o contenido/, y no se va a mandar a los celulares."; exit 1; }
