# PROBA58 — EGIAZTAPEN PLANA / PLAN DE VALIDACIÓN

**Rama de pruebas:** `proba58-txantiloiak-integrazioa`. **No publicar en `main` hasta superar las pruebas.**

## Evidencias verificadas en GitHub

- Existen y se pueden localizar por GitHub API cinco plantillas XLSX: ARGI, PANEL EZKUTUAK, NOR DA NOR?, TRIVIAL y BINGO.
- Se han generado y guardado dos nuevas plantillas XLSX sin actividades, derivadas de los ejemplos originales de LETREN ERAZTUNAK e IRAKURKETA PARTEKATUA. Se conservaron nombres de hojas, encabezados, instrucciones y estilos; falta probar la importación real.
- DEFINIZIOEN TXAPELKETA crea definiciones en vivo; no necesita XLSX si se mantiene la modalidad acordada.
- La rama de pruebas contiene `txantiloiak.html`, `txantiloiak-prestaketa.js`, `txantiloiak-prestaketa.css` y `proba58-egiaztapena.html`.
- El catálogo de plantillas ya no se oculta en pantallas estrechas.

## Pruebas que NO están superadas

- [ ] Ejecutar `proba58-egiaztapena.html` desde una publicación de PROBA58 y confirmar que los **7 XLSX** dan OK (ya se apuntan las dos plantillas nuevas).
- [ ] Abrir cada XLSX en Excel/Google Sheets y verificar pestañas, columnas, validaciones y ejemplos.
- [ ] Confirmar que los 5 XLSX de plantilla se pueden importar y que el juego inicia con material real.
- [x] Examinar estructura XLSX y crear plantillas sin actividades para LETREN ERAZTUNAK e IRAKURKETA PARTEKATUA.
- [x] Verificar en el contenido OOXML que las dos plantillas nuevas incluyen hojas, encabezados y áreas de actividades vacías; mejora del comprobador PROBA58 para validar esquemas (commit `7fc2b5dc`). La ejecución en navegador y la importación real siguen pendientes.
- [ ] Verificar el importador real de ambos juegos y probar una actividad creada desde las nuevas plantillas.
- [ ] Verificar que cambiar de juego siempre muestra el enlace XLSX correcto.
- [ ] Verificar que BANKUKO JARDUERAK y NIRE XLSX KARGATU siguen operativos sin datos precargados.
- [ ] Confirmar pantalla completa y controles superiores, sin elementos duplicados ni solapamientos, en los 8 juegos.
- [x] Retirar la etiqueta antigua `MAKETA01` del pie del menú principal (rama PROBA58).
- [ ] Sesión Firebase: profesor crea PIN; primer alumno entra y aparece en pantalla docente.
- [ ] Segundo alumno en otra pestaña/dispositivo entra sin bloqueo ni colisión de identificadores.
  - Implementado reintento de identidad anónima de una sola vez para una colisión de UID con otro apodo (commit `2fa66596`); falta probar con dos pestañas, navegador privado y Chromebook.
- [ ] Repetir entrada con Edge y ventana privada; revisar sincronización en tiempo real.
- [ ] Repetir pruebas de DEFINIZIOEN TXAPELKETA e IRAKURKETA PARTEKATUA durante todas sus fases.
- [ ] Revisar los 8 juegos antes de mezclar cambios con `main`.

## Plantillas nuevas (commit 3de2ccf0)

- `adibideak/LETREN_ERAZTUNAK_TXANTILOIA_XLSX.xlsx` (`GALDERAK`, `ARGIBIDEAK`).
- `adibideak/IRAKURKETA_PARTEKATUA_TXANTILOIA_XLSX.xlsx` (`JARRAIBIDEAK`, `IRAKURKETA`, `PARAGRAFOAK`, `GALDERAK`).

## Validaciones de plantillas (29/11/2026)

- [x] Los siete XLSX se han recuperado por GitHub API y se ha inspeccionado su directorio OOXML, comprobando la presencia de hojas de cálculo. Esto **no** confirma que el importador del juego los acepte.
- [x] En LETREN ERAZTUNAK e IRAKURKETA PARTEKATUA se han inspeccionado directamente hojas y columnas (archivos sin comprimir). El validador del navegador ahora comprueba ambos juegos, incluidos los encabezados de preguntas y que las zonas de actividad sigan vacías (`396758ad`).
- [x] Catálogo actualizado con instrucciones concretas para rellenar las plantillas y aviso de que la plantilla vacía no es una partida jugable (`7e254478`).
- [ ] Ejecutar el validador actualizado en navegador y probar XLSX con contenido real en cada importador.

## Diagnóstico adicional

- [x] Auditoría estática de la inscripción y de la escucha de participantes de IRAKURKETA PARTEKATUA, con protocolo de reproducción documentado en `PROBA58_FIREBASE_DIAGNOSTIKOA.md`.
- [ ] Verificar en Firebase Console que las reglas **publicadas** corresponden con las del repositorio.
- [ ] Ejecutar los escenarios de dos alumnos: misma ventana en distintas pestañas, Edge y ventana privada.

## Compatibilidad del cargador y enlaces — revisión estática

- [x] Los siete enlaces coinciden exactamente, en el mismo orden, en `txantiloiak-prestaketa.js`, `txantiloiak.html` y `proba58-egiaztapena.html`. Falta comprobar el cambio de juego en navegador.
- [x] Corregido un posible `NotFoundError` al insertar el botón de plantilla cuando `#material` no es hijo directo de `.config` (commit `a28cb150`).
- [x] Comparadas las hojas y columnas de IRAKURKETA PARTEKATUA con `jokoak/08_irak/xlsx-reader.js`: exige `IRAKURKETA`, `PARAGRAFOAK`, `GALDERAK`, título en B4, texto a partir de fila 4 y 1–3 preguntas por párrafo; tipos `AUKERAK`, `EGIA_GE_ZURRA` o `LABURRA`. La pantalla del profesor llama a `window.IP_readWorkbook`.
- [ ] Importar un XLSX rellenado desde la plantilla en una sesión de prueba real y comprobar todas las fases de lectura.

## LETREN ERAZTUNAK — compatibilidad heredada

- [x] Inspeccionado `V02_JOKOAK/LETREN_ERAZTUNA_TXOKO_V02.html`: el cargador histórico usa `accept=".csv,text/csv"` y lee texto CSV con las columnas `BILDUMA`, `LETRA`, `MOTA`, `GALDERA`, `ERANTZUNA`; exige 18 letras por colección.
- [x] La plantilla XLSX nueva conserva esos encabezados, los valores `HASTEN` / `DAUKA` y la exigencia de 18 letras en las instrucciones.
- [ ] **No asumir** que la antigua versión CSV demuestra compatibilidad XLSX de la versión integrada `sarrerak.html`. Probar una colección de 18 preguntas cargada desde un XLSX real y verificar los selectores de ambos equipos.
- [ ] Verificar que cambiar entre juegos actualiza el enlace de descarga mediante el botón de preparación, no solo en los catálogos estáticos.

## Txantiloi-botoia — proba automatikoa

- [x] Sortu `proba58-botoia-egiaztapena.html`: `txantiloiak-prestaketa.js` fitxategia iframe isolatuan kargatu eta zortzi jokoetarako esteka, etiketa, `download` atributua eta botoi bakarra egiaztatzen ditu.
- [x] Erantsi proba honetarako esteka `proba58-egiaztapena.html` orrian.
- [x] Ejecución aislada del **código real** de `txantiloiak-prestaketa.js` en un simulador de DOM JavaScript: 10/10 comprobaciones de selección de juego, enlace, etiqueta, descarga y recolocación superadas el 29/11/2026. **No equivale a una ejecución en navegador real.**
- [ ] **Ez da nabigatzailean exekutatu**: PROBA58 URL argitaratuan edo bere fitxategiak zerbitzatzen dituen tokiko zerbitzari batean ireki eta 10/10 emaitza egiaztatu. Ez du inportatzailea edo Firebase egiaztatzen.

## Verificación de inscripción contra servidor (rama PROBA58)

- [x] Comprobado que `jokoak/08_irak/firebase-config.js` y `V02_JOKOAK/IRAKURKETA_PARTEKATUA/firebase-config.js` son idénticos. Esto **no verifica** que las versiones integradas o publicadas usen el mismo proyecto.
- [x] En la pantalla independiente del alumno `jokoak/08_irak/index.html`, la comprobación posterior al `runTransaction` usa ahora `getDocFromServer(pr)` en lugar de `getDoc(pr)` (commit `f2d11c29`). Así la comprobación exige respuesta del servidor y no depende de la caché local.
- [ ] Confirmar en navegador que el participante aparece realmente en el panel docente después de la confirmación del servidor. Una lectura positiva en el alumno **no acredita** visibilidad en el profesor.
- [ ] Auditar por separado el alumno integrado dentro de `sarrerak.html`: el archivo de 3,7 MB no se pudo recuperar íntegro para comprobar si replica el mismo código; no asumir que la corrección independiente alcanza la pantalla integrada.

## Auditoría directa de `sarrerak.html` — integración PROBA58

- [x] Archivo integrado completo inspeccionado mediante GitHub blob (3.699.817 caracteres). Confirma que carga `txantiloiak-prestaketa.js` y `txantiloiak-prestaketa.css`.
- [x] **Hallazgo real:** además del módulo nuevo, `sarrerak.html` incluye el antiguo `jt-proba58-txantiloi-botoia`, que añade `#jtProba58TemplateRow` / `#jtTemplateDownload`. El antiguo control solo incorpora cinco XLSX y ofrece enlaces informativos para LETREN ERAZTUNAK e IRAKURKETA PARTEKATUA.
- [x] Corrección preventiva en `txantiloiak-prestaketa.css`: `#jtProba58TemplateRow{display:none!important}` (commit `9f5c81b3`). No eliminar este nodo del DOM: el observador antiguo vuelve a crearlo si falta. Se mantiene visible el control centralizado `#jt-txantiloia-proba58`.
- [x] Comprobado en el HTML integrado que `show(i)` cambia la clase `active` y `aria-pressed` de `#nav button`, señales que utiliza el módulo centralizado para determinar el juego.
- [ ] **Atención al despliegue:** `sarrerak.html` contiene `<base href="https://plarrieta.github.io/jokoen_txokoa/">`; en una vista previa de otra ruta, la carga relativa del JS y CSS puede apuntar a la publicación principal, no a los archivos de PROBA58. No considerar válida una prueba de rama si sus recursos cargados proceden de `main`.
- [ ] Verificar visualmente en navegador que solo aparece un botón, que el CSS centralizado se carga desde la versión correcta y que las descargas de juegos 5 y 7 son XLSX reales.

## Precauciones

**No interpretar** una URL existente, un archivo presente o una firma ZIP válida como prueba de que el importador funciona.

**No modificar** las reglas de Firebase, credenciales, PIN o flujo de sesiones sin haber inspeccionado el código correspondiente. Los síntomas (alumno invisible para docente, bloqueo de segunda pestaña) no prueban una causa concreta.

**No promocionar** PROBA58 a la versión oficial hasta completar y registrar los resultados.

## Archivos de prueba

- `txantiloiak.html`: catálogo XLSX y explicaciones por juego.
- `proba58-egiaztapena.html`: pruebas de descarga y estructura básica OOXML.

## Kontrol berria: baliabideen jatorria (0575d237)

- [x] `proba58-baliabide-jatorria.html` sortu da probako `sarrerak.html` iframe batean kargatzeko eta benetako `baseURI`, txantiloi JS/CSS estekak eta `main`-erako desbideratze posiblea erakusteko.
- [ ] Proba-zerbitzari batean ireki, egiaztatu `sarrerak.html` eta bere baliabideak **benetan PROBA58tik** datozela. Diagnostikoa ez da Firebase saio-proba, ezta XLSX inportazio-proba ere.
- [ ] Emaitza faltsu positiborik ez onartu: `main`-eko JavaScript/CSS erabiltzen baditu, proba ez dago gaindituta.

## XLSX esteken oinarriaren zuzenketa (29/11/2026)

- [x] `txantiloiak-prestaketa.js`-en deskargen URLak JavaScript moduluaren kokapenarekiko ebazten dira, ez dokumentuko `<base>` etiketarekiko (commit `e59a1e45`). Horrek main-era oker joateko arriskua murrizten du, baldin eta modulua bera benetan proba-bertsiotik kargatzen bada.
- [x] `proba58-botoia-egiaztapena.html`-en `<base>` faltsu bat txertatu da kasu hori probatzeko, eta 11. egiaztapena gehitu da (commit `2b19da11`).
- [ ] Proba hori benetako nabigatzailean exekutatzea falta da. Probako JavaScript-a main-etik kargatzen bada, ezin da baliozkotzat jo.

## Sarrerak: bertsioaren baliabideak isolatzea (29/11/2026)

- [x] `sarrerak.html` fitxategiko `<base href="https://plarrieta.github.io/jokoen_txokoa/">` zuzendu da `<base href="./">` bihurtuz (`fbcac497`). GitHubeko diff-ean aldaketa hori bakarrik agertzen da.
- [x] Orain bide erlatiboek sarrerak orria dagoen hedapenaren barruan bilatzen dituzte baliabideak, ez derrigorrez `main` argitalpenean.
- [ ] Nabigatzaile batean benetako baliabideen URLak eta erantzunak egiaztatu, eta iframe bidezko jokoak/karga XLSX probatu. Aldaketa estatikoa ez da jokagarritasunaren froga.

## Baieztapen zerbitzarikoa derrigorrezkoa (29/11/2026)

- [x] `jokoak/08_irak/index.html`: ikasleak ez du `ERREGISTRATUTA` ikusten `getDocFromServer(pr)` deia amaitu, dokumentua existitzen dela egiaztatu eta `nick` / `uid` bat datozela baieztatu arte (commit `cf93fc3`).
- [x] Zerbitzariko egiaztapenak huts egiten badu, sarrera-botoia berriro aktibatzen da. Transakzioak lehendik dagoen ikaslearen dokumentua berrerabiltzen du, kontagailua berriro handitu gabe.
- [ ] Nabigatzaileko benetako proba: ikasleak zerbitzarian baieztapena jasotzen duenean irakaslearen panelean agertzen dela ziurtatu. **Zerbitzariko baieztapenak ez du irakaslearen `onSnapshot` entzungailuaren funtzionamendua frogatzen.**
- [ ] Bi fitxen kasuak, Edge eta leiho pribatua, zuzenean probatu. `sarrerak.html` bide integratua bereiz aztertu.
