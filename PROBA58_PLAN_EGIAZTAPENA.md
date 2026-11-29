# PROBA58 — EGIAZTAPEN PLANA / PLAN DE VALIDACIÓN

**Rama de pruebas:** `proba58-txantiloiak-integrazioa`. **No publicar en `main` hasta superar las pruebas.**

## Evidencias verificadas en GitHub

- Existen y se pueden localizar por GitHub API cinco plantillas XLSX: ARGI, PANEL EZKUTUAK, NOR DA NOR?, TRIVIAL y BINGO.
- Existen dos XLSX de ejemplo: LETREN ERAZTUNAK e IRAKURKETA PARTEKATUA. **No son todavía plantillas vacías verificadas**.
- DEFINIZIOEN TXAPELKETA crea definiciones en vivo; no necesita XLSX si se mantiene la modalidad acordada.
- La rama de pruebas contiene `txantiloiak.html`, `txantiloiak-prestaketa.js`, `txantiloiak-prestaketa.css` y `proba58-egiaztapena.html`.
- El catálogo de plantillas ya no se oculta en pantallas estrechas.

## Pruebas que NO están superadas

- [ ] Ejecutar `proba58-egiaztapena.html` desde una publicación de PROBA58 y confirmar que los **7 XLSX** dan OK.
- [ ] Abrir cada XLSX en Excel/Google Sheets y verificar pestañas, columnas, validaciones y ejemplos.
- [ ] Confirmar que los 5 XLSX de plantilla se pueden importar y que el juego inicia con material real.
- [ ] Examinar la estructura exacta y el importador de LETREN ERAZTUNAK e IRAKURKETA PARTEKATUA antes de crear sus plantillas vacías.
- [ ] Verificar que cambiar de juego siempre muestra el enlace XLSX correcto.
- [ ] Verificar que BANKUKO JARDUERAK y NIRE XLSX KARGATU siguen operativos sin datos precargados.
- [ ] Confirmar pantalla completa y controles superiores, sin elementos duplicados ni solapamientos, en los 8 juegos.
- [ ] Sesión Firebase: profesor crea PIN; primer alumno entra y aparece en pantalla docente.
- [ ] Segundo alumno en otra pestaña/dispositivo entra sin bloqueo ni colisión de identificadores.
- [ ] Repetir entrada con Edge y ventana privada; revisar sincronización en tiempo real.
- [ ] Repetir pruebas de DEFINIZIOEN TXAPELKETA e IRAKURKETA PARTEKATUA durante todas sus fases.
- [ ] Revisar los 8 juegos antes de mezclar cambios con `main`.

## Precauciones

**No interpretar** una URL existente, un archivo presente o una firma ZIP válida como prueba de que el importador funciona.

**No modificar** las reglas de Firebase, credenciales, PIN o flujo de sesiones sin haber inspeccionado el código correspondiente. Los síntomas (alumno invisible para docente, bloqueo de segunda pestaña) no prueban una causa concreta.

**No promocionar** PROBA58 a la versión oficial hasta completar y registrar los resultados.

## Archivos de prueba

- `txantiloiak.html`: catálogo XLSX y explicaciones por juego.
- `proba58-egiaztapena.html`: pruebas de descarga y estructura básica OOXML.
