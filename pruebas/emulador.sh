#!/bin/bash
# Instala la app en un Android simulado, la abre y confirma que sale la bienvenida (solo sale si la Biblia cargó)
A=mx.jovenesunidos.app; mkdir -p salida; adb install -r apk/JovenesUnidos.apk || exit 1
for n in 1 2 3 4; do
  adb logcat -c; adb shell am start -W -n $A/mx.misapps.MainActivity > salida/app.txt 2>&1; sleep 18; adb exec-out screencap -p > salida/app.png
  adb logcat -d | grep -E "AndroidRuntime|FATAL|chromium|$A" | tail -60 >> salida/app.txt
  grep -qE "FATAL EXCEPTION|Fatal signal|Uncaught" salida/app.txt && { echo "::error title=emulador::$(tail -n 25 salida/app.txt | cut -c1-220 | awk '{printf "%s%%0A", $0}')"; exit 1; }
  for m in 1 2 3 4; do
    adb shell uiautomator dump /sdcard/v.xml > salida/lectura.txt 2>&1; adb shell cat /sdcard/v.xml > salida/v.xml 2>&1
    grep -q "Cómo te llamas" salida/v.xml && { echo "::notice title=emulador::La app abre bien"; exit 0; }; sleep 6
  done
done
echo "::error::La app no mostró la bienvenida"; tail -n 20 salida/app.txt; exit 1
