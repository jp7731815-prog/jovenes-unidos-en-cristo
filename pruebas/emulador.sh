#!/bin/bash
# Instala la app en un Android simulado, la abre y confirma que sale la bienvenida (solo sale si la Biblia cargó)
A=mx.jovenesunidos.app; mkdir -p salida; adb install -r apk/JovenesUnidos.apk || exit 1
nota() { echo "::$1 title=emulador::$( (echo "$2"; [ "$1" = error ] && { grep -o 'text="[^"]\+"' salida/v.xml | head -8; cat salida/lectura.txt; tail -n 15 salida/app.txt | cut -c1-200; }) | sed 's/%/%25/g' | awk '{printf "%s%%0A", $0}')"; }
for n in 1 2 3 4 5; do
  adb logcat -c; adb shell am start -W -n $A/mx.misapps.MainActivity > salida/app.txt 2>&1; sleep 20; adb exec-out screencap -p > salida/app.png
  adb logcat -d | grep -E "AndroidRuntime|FATAL|chromium|$A" | tail -60 >> salida/app.txt
  grep -E "FATAL EXCEPTION|Fatal signal|Uncaught" -A3 salida/app.txt | grep -qE "$A|Uncaught" && { nota error "La app se cerró"; exit 1; }
  # Un emulador lento a veces muestra encima "la app del sistema no responde": se cierra y se vuelve a leer
  for m in 1 2 3 4 5; do
    adb shell uiautomator dump /sdcard/v.xml > salida/lectura.txt 2>&1; adb shell cat /sdcard/v.xml > salida/v.xml 2>&1
    grep -q "mo te llamas" salida/v.xml && { nota notice "La app abre bien"; exit 0; }
    grep -qE "responding|Close app" salida/v.xml && adb shell am broadcast -a android.intent.action.CLOSE_SYSTEM_DIALOGS >/dev/null 2>&1; sleep 8
  done
  adb shell am force-stop $A
done
nota error "La app no mostró la bienvenida"; exit 1
