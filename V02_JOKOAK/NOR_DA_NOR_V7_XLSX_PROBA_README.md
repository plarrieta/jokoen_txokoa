# NOR DA NOR? — XLSX proba (FK01–FK10)

Proba-bilduma bakarrik. Ez du menu ofiziala ordezkatzen.

## Egiaztatuta
- V7 jokoaren CSV formatua mantendu da.
- XLSX irakurgailua gehitu da: lehen orria, id / izena / azalpena (edo formula) / BAI-EZ galderak.
- FK01–FK10erako 10 XLSX editagarri lokalek egitura proba automatikoa gainditu dute (20 txartel bakoitzeko; 200 guztira).
- 10 unitate hautatzeko bankuko menua gehitu da PROBA HTMLra.

## Oraindik egiteke
- GitHuben lehendik dauden `JARDUEREN_BANKUA/03_NOR_DA_NOR/UNITATEAK_50/NOR_DA_NOR_FK*.xlsx` bankuko fitxategiak (ez dira hemengo CSV/XLSX berriak) bateragarriak direla egiaztatu.
- Nabigatzaileko benetako karga, galdera-erantzunen egiaztapen pedagogikoa eta irakaslearen oniritzia.
- GitHub Pagesen proba-orria argitaratzea, menu nagusia ukitu gabe.

## Proba-orria
`V02_JOKOAK/NOR_DA_NOR_V7_XLSX_PROBA.html`

Bankuko hautagailua GitHub Pages ingurunean erabiltzeko prestatuta dago. Fitxategi lokala irekitzean, XLSX/CSV aukeragailua erabili behar da.

## Segurtasuna
Ez aldatu `main` adarra azken probak egin arte.

## 2026-12-01 — Bankuko FK01en arazoa aurkituta
- `JARDUEREN_BANKUA/03_NOR_DA_NOR/UNITATEAK_50/NOR_DA_NOR_FK01.xlsx` fitxategia aztertu da (lehen lan-orriko goiburuak).
- Ezaugarri-zutabeek `Hau 1. erronkaren erantzun zuzena al da ...` gisako testua dute: ez dira NOR DA NOR? jokoaren ezaugarri semantikoak.
- Proba-bertsioak mota horretako galderak **baztertzen ditu**, ez ditu baliozkotzat ematen.
- FK01–FK10 V7 EDIZIORAKO XLSXek egitura teknikoaren proba lokala gainditu dute (20 txartel/fitxategi). Edukiaren pedagogia eta nabigatzaileko benetako karga egiaztatzeke daude.
- Bankuko beste bederatzi XLSXak ez daude banan-banan egiaztatuta; ez dira automatikoki ontzat eman.

## 2026-12-01 — FK01–FK10 bankuko auditoria osatua
- GitHuben dauden `NOR_DA_NOR_FK01.xlsx` eta `NOR_DA_NOR_FK10.xlsx` arteko 10 fitxategiak zuzenean irakurri dira.
- 10/10: 12 txartel eta 12 ezaugarri-zutabe; galderak `Hau X. erronkaren erantzun zuzena al da...` motakoak. Ez dira NOR DA NOR jokorako galdera semantikoak.
- Proba HTMLan bankuko FK01–FK10 fitxategi horien karga espresuki blokeatu da eta mezu argia bistaratzen da. Ez da fitxategi zaharrik ordezkatu.
- Beste 10 fitxategi berrien egitura teknikoa (FK01–FK10 V7 EDIZIORAKO) tokian egiaztatuta dago; proba-nabigatzailean egiaztatu eta gero GitHubeko bankuan jarri behar dira.
- `main` adarra ez da aldatu.

## 2026-12-02 — 25 unitateko proba-bankuko egiaztapena

- FK01–FK10 eta MA01–MA15: GitHuben dauden **25 CSV fitxategiak zuzenean irakurri eta aztertu dira**, `V7_BALIOZTATUAK` karpetatik.
- Guztira: **500 txartel**, **739 BAI/EZ galdera-zutabe**.
- 25/25: `id, izena, azalpena` goiburuak, 20 kontzeptu, zutabe kopuru koherentea eta 20 sinadura desberdin.
- Fitxategi lokal guztietan gainera egiaztatu da galdera bakoitzak gutxienez BAI bat eta EZ bat duela.
- Hautagailuko testu zaharrak zuzendu dira: 25 unitateak eta `azalpena`/`formula` onartzea argi azaltzen da.
- **Ez dago oraindik amaituta:** Chrome/Edgeko nabigatzailean benetako partida osoko proba; galderen azken egiaztapen pedagogikoa; XLSX editagarriak GitHubeko bankuan argitaratzea.
- **GitHub Pages** ohiko argitalpenak ez du automatikoki `proba/nor-da-nor-v7-xlsx` adarra argitaratzen. Ez esan proba-jokoa zuzenean eskuragarri dagoenik, harik eta proba-argitalpena egin arte.
- `main` adarra ez da aldatu.

## 2026-12-02 — 25 CSVen azken karga-auditoria eta probako botoia
- Proba-adarrean argitaratutako **25 CSVak banan-banan irakurri** dira GitHuben, ez soilik disko lokaleko kopiak.
- Egiaztatu da: 20 txartel unitateko, BAI/EZ balioak, id bakarrak, zutabe kopuru egokia eta 20 sinadura desberdin. **25/25 gaindituta** (500 txartel eta 739 galdera-zutabe).
- Jokoaren proba-HTMLan **25 UNITATEAK EGIAZTATU** botoia gehitu da. Botoiak nabigatzailetik 25 CSVak `fetch` bidez irakurri, jokoaren `parseCSV` eta `buildData` funtzioak exekutatu eta emaitzak pantailan bistaratzen ditu.
- **Botoiaren nabigatzaileko benetako exekuzioa ez da oraindik egiaztatu**: proba-adarra ez da GitHub Pagesen argitaratu eta ez dago browser-automatizaziorako GitHubeko HTMLa lokalki eskuragarri.
- Erabili proba-HTMLa eta haren `JARDUEREN_BANKUA` karpeta zerbitzari berean. `file:` bidez irekitzean, hautagailuan `CSV/XLSX` fitxategia lokalki aukeratu; urruneko banku-karga ez dabil modu horretan.
- Behin 25/25 arrakastaz egiaztatuta, benetako partida batean sekretua aukeratu, galderak egin, txartelak baztertu eta amaierako egoera egiaztatu; lehenengo FK01, MA08 eta MA15 unitateekin.
- Irakaslearen azken berrikuspen pedagogikoa eta XLSX editagarriak bankuan jartzea oraindik egiteke.
- `main` adarra ez da aldatu.

## 2026-12-02 — Chromium bidezko proba independentea
- Chromium eta Playwright erabilita, **25 unitate, 500 sekretu eta 739 galdera-zutabe** probatu dira HTML proba autonomoan.
- BAI/EZ erantzunen araberako txartel-bazterketa eta erantzuna identifikatzea: **500/500 kasutan arrakasta, 0 errore; gehienez 8 galdera kasuko**.
- FK01, MA08 eta MA15: 3 partida interaktibo automatizatu ere osatu dira.
- HTML proba fitxategia: `NOR_DA_NOR_25_UNITATE_NABIGATZAILE_PROBA.html` (elkarrizketan deskargatzeko eskainia; ez da repo ofizialean integratu).
- **Kontuz:** Hau ez da V7 HTML ofizialaren nabigatzaileko proba. Ingurune lokal honen segurtasun politikak `file:` eta `localhost` bidezko nabigazioa blokeatu ditu; HTML edukia `page.set_content()` bidez txertatu da.
- GitHub Pagesek 25 CSVak `fetch` bidez benetan kargatzen dituela, V7ren interfazea, eta XLSX kargatzailea egiaztatzea falta da.
- `main` adarra ez da aldatu.
