#!/usr/bin/env python3
"""Junta los archivos de fuente/ y contenido/ en una sola pantalla: pantalla/index.html"""
import base64, pathlib
aqui = pathlib.Path(__file__).parent
lee = lambda f: (aqui / f).read_text(encoding='utf-8')
codigo = [f'// ---- {f.name}\n' + f.read_text(encoding='utf-8') for c in ('contenido', 'fuente') for f in sorted((aqui / c).glob('*.js'))]
logo = 'data:image/webp;base64,' + base64.b64encode((aqui / 'fuente/logo.webp').read_bytes()).decode()
x = lee('fuente/index.html').replace('/*ESTILOS*/', lee('fuente/estilos.css')).replace('/*CODIGO*/', "'use strict';\n" + '\n'.join(codigo)).replace('"LOGO"', f'"{logo}"')
(aqui / 'pantalla').mkdir(exist_ok=True)
(aqui / 'pantalla/index.html').write_text(x, encoding='utf-8')
print('pantalla/index.html:', len(x) // 1024, 'KB')
