#!/usr/bin/env python3
"""Arma la vista previa con datos de ejemplo en muestra/salida/: python3 armar.py && python3 muestra/armar.py"""
import pathlib, shutil
aqui = pathlib.Path(__file__).parent; s = aqui / 'salida'; s.mkdir(exist_ok=True)
x = (aqui.parent / 'pantalla/index.html').read_text(encoding='utf-8')
x = x.replace('<script>\n', '<script src="nube-falsa.js"></script>\n<script>\n', 1)
assert 'nube-falsa.js' in x
(s / 'app.html').write_text(x, encoding='utf-8')
for f in (aqui / 'index.html', aqui / 'nube-falsa.js', aqui.parent / 'pantalla/biblia.json'): shutil.copy(f, s)
