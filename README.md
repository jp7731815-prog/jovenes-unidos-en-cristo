# Jóvenes Unidos en Cristo

[Descargar para Android](https://github.com/jp7731815-prog/jovenes-unidos-en-cristo/releases/latest/download/JovenesUnidos.apk)

| Carpeta | Qué tiene |
| --- | --- |
| `contenido/` | Los 60 temas (`temas-1.js`, `temas-2.js` y `temas-3.js`), juegos, himnos y explicaciones de la Biblia. Es lo más fácil de cambiar |
| `fuente/` | El código, en orden: base, temas, Biblia, pantallas, juegos, líder, grupo y acciones; `1b-nube.js` es la conexión con Firebase |
| `android/` | La parte de Android: voz, recordatorios y actualizaciones |
| `firestore.rules` | Quién puede ver y escribir en Firebase |
| `web/` | La versión para iPhone: https://jp7731815-prog.github.io/jovenes-unidos-en-cristo/ |
| `muestra/` | Vista previa con datos de ejemplo. No va en la app |
| `pruebas/` | Lo que se revisa solo antes de publicar |

Al guardar un cambio, GitHub arma la app, la prueba y la publica. Quien ya la tiene recibe el cambio al abrirla.

Para cambiar un tema, abre su archivo en `contenido/`. Al principio de `temas-1.js` se explica qué es cada renglón.

Biblia: Reina-Valera 1909, dominio público, con ortografía y algunas palabras actualizadas. Los datos salen de [open-bibles](https://github.com/seven1m/open-bibles).
