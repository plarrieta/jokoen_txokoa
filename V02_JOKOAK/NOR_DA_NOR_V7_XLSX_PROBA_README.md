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
