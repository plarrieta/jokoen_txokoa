# NOR DA NOR? — 50 unitateen egiaztapen automatiko bateratua

**Data:** 2026-12-02
**Biltegia:** `plarrieta/jokoen_txokoa` · `main`
**Egoera:** XLSXen egitura eta datu-formatua egiaztatuak; nabigatzaileko benetako partida ez da exekutatu.

## Emaitza nagusiak

- 50/50 XLSX berrikusiak GitHub-etik deskargatu eta barruko `xl/worksheets/sheet1.xml` datuak irakurri dira.
- 50/50: `id`, `izena`, `formula` hasierako zutabeak egokiak.
- 50/50: 20 txartel, guztira 1.000 txartel.
- Guztira 1.838 BAI/EZ galdera-zutabe (unitate bakoitzeko galderak; ez dira galdera global bakarrak).
- 50/50: lerro bakoitzean zutabe kopuru egokia eta identifikatzaileak beteta.
- 50/50: BAI/EZ erantzun guztiak baimendutako balioetan.
- 50/50: ID eta BAI/EZ erantzun-konbinazio errepikaturik ez.
- 50/50: galdera guztiek badituzte gutxienez BAI bat eta EZ bat.
- 50/50: galdera kopuruak 20–54 bitartekoak.
- `JARDUEREN_BANKUA/katalogoa.json`-en 50/50 NOR DA NOR? sarrerak `*_BERRIKUSIA.xlsx` fitxategietara bideratuta daude.

## Jokoaren inportatzailearen kodearen berrikuspena

- `sarrerak.html` barruko `norXlsxToRows(file)` funtzioak OOXML lan-liburua irakurtzen du; `KONTZEPTUAK` izeneko orririk ez badago, lehen orria erabiltzen du. Berrikusitako XLSXek `TXARTELAK` dute lehen orri, eta horregatik egituraren arabera bateragarriak dira.
- `norCSVFromRows` bidez datuak CSV bihurtu eta `buildData(parseCSV(...))` balioztatzaileari pasatzen zaizkio.
- Balioztatzaileak `id`, `izena`, `formula` eta BAI/EZ ezaugarriak behar ditu; gehienez 24 txartel eta erantzun-konbinazio desberdinak onartzen ditu.
- `JARDUEREN_BANKUA/nor-bank52.js`-ek katalogoko fitxategia fetch bidez jaitsi eta sarrerako XLSX aukeratzailera transferitzen du.
- Kodearen azterketak bide logikoaren bateragarritasuna erakusten du, **ez** nabigatzaileko inportazio exekutatuaren emaitza.

## Unitateen laburpena

| Unitatea | Txartelak | Galderak | Egituraren emaitza |
|---|---:|---:|---|
| BG01 | 20 | 20 | ONDO |
| BG02 | 20 | 20 | ONDO |
| BG03 | 20 | 26 | ONDO |
| BG04 | 20 | 27 | ONDO |
| BG05 | 20 | 29 | ONDO |
| BG06 | 20 | 29 | ONDO |
| BG07 | 20 | 34 | ONDO |
| BG08 | 20 | 27 | ONDO |
| BG09 | 20 | 30 | ONDO |
| BG10 | 20 | 33 | ONDO |
| BG11 | 20 | 30 | ONDO |
| BG12 | 20 | 33 | ONDO |
| BG13 | 20 | 32 | ONDO |
| BG14 | 20 | 30 | ONDO |
| FK01 | 20 | 28 | ONDO |
| FK02 | 20 | 29 | ONDO |
| FK03 | 20 | 33 | ONDO |
| FK04 | 20 | 32 | ONDO |
| FK05 | 20 | 35 | ONDO |
| FK06 | 20 | 33 | ONDO |
| FK07 | 20 | 35 | ONDO |
| FK08 | 20 | 30 | ONDO |
| FK09 | 20 | 31 | ONDO |
| FK10 | 20 | 30 | ONDO |
| MA01 | 20 | 27 | ONDO |
| MA02 | 20 | 31 | ONDO |
| MA03 | 20 | 34 | ONDO |
| MA04 | 20 | 40 | ONDO |
| MA05 | 20 | 41 | ONDO |
| MA06 | 20 | 37 | ONDO |
| MA07 | 20 | 38 | ONDO |
| MA08 | 20 | 43 | ONDO |
| MA09 | 20 | 46 | ONDO |
| MA10 | 20 | 46 | ONDO |
| MA11 | 20 | 41 | ONDO |
| MA12 | 20 | 48 | ONDO |
| MA13 | 20 | 46 | ONDO |
| MA14 | 20 | 47 | ONDO |
| MA15 | 20 | 45 | ONDO |
| TE01 | 20 | 45 | ONDO |
| TE02 | 20 | 45 | ONDO |
| TE03 | 20 | 42 | ONDO |
| TE04 | 20 | 54 | ONDO |
| TE05 | 20 | 46 | ONDO |
| TE06 | 20 | 46 | ONDO |
| TE07 | 20 | 45 | ONDO |
| TE08 | 20 | 48 | ONDO |
| TE09 | 20 | 47 | ONDO |
| TE10 | 20 | 46 | ONDO |
| TE11 | 20 | 48 | ONDO |

## Egiteke

1. Webgunea benetako nabigatzailean ireki eta jarduera-bankuaren bidez XLSX bat kargatu.
2. Banako kasu adierazgarrietan (BG, FK, MA eta TE) partida hasi, galderak erakutsi eta erantzun/ezabapen-fluxua egiaztatu.
3. Kargatzeko edo partidarako akatsak agertuz gero, inportatzailea edo fitxategia zuzendu eta berriro proba egin.
4. Eduki pedagogikoaren zuzentasuna eta galdera guztien interpretazio anbiguorik eza irakaslearen azken berrikuspenarekin berretsi.

**Oharra:** BAI/EZ matrizearen bereizgarritasuna eta balio-formatua probatu dira; ez da 1.838 galderen egiazkotasun semantikoa banaka aztertu.
