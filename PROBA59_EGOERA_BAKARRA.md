# JOKOEN TXOKOA — PROBA59 · ZER DAGO EGINDA ETA ZER FALTA
**Eguneratua:** 2026-11-29. **Lan-adarra:** `proba59-itxiera-20261129`. **Ez batu main-era proba errealak egin arte.**

## Helburua eta arauak
- Zortzi jokoak soilik. Mantendu onartutako diseinu eta logika; ez berregin ARGI edo NOR DA NOR V7.
- Kostua 0 €, publiko eta doan, irakasle-konturik gabe; jokoaren materiala XLSX bidez.
- Sarrera bateratuen eredua MAKETA02. Mugitu aldaketak soilik egiaztatu ondoren.
- **Ez markatu 'eginda' kodigoa egoteagatik bakarrik.** Egoerak: KODEAN / FROGATUTA / FALTA / EZ EGIAZTATUA.

## PROBA58tik egiaztatutako kode-aldaketak
- [x] **KODEAN:** zazpi txantiloi XLSX; bi berri: LETREN ERAZTUNAK eta IRAKURKETA PARTEKATUA.
- [x] **KODEAN:** TXANTILOIA DESKARGATU estekak, erdiko botoia eta katalogoa. DEFINIZIOAK jokoan azalpena, ez XLSX.
- [x] **KODEAN:** txantiloi-botoi zaharraren ikusgarritasuna ezabatzeko CSS; kontrol bikoiztua saihesteko.
- [x] **KODEAN:** sarrerak.html-en base URL erlatiboa; probaren baliabideak main-etik nahasteko arriskua murrizten du.
- [x] **KODEAN:** IRAKURKETA PARTEKATUA ikaslearen zerbitzariko idazketa-egiaztapena; irakaslearen bildumaren listener, cache eta errore-abisuen diagnostikoa.
- [ ] **FROGATU:** Aurreko aldaketa guztiek nabigatzailean eta Firebase-rekin funtzionatzen dutela.

## Lehentasuna 1 — multijokalari funtzionamendua
- [ ] Irakasleak saioa ireki eta PIN zuzena ageri da.
- [ ] A ikaslea sartzen da eta irakaslearen pantailan ageri da.
- [ ] B ikaslea beste fitxa batean sartzen da: biak ageri dira, 2/25.
- [ ] B ikaslea Edge eta leiho pribatuan probatu.
- [ ] DEFINIZIOEN TXAPELKETA: sarbidea, bozketa 1 (4), bozketa 2 (2), finala, hobekuntzak, azken bozketa.
- [ ] IRAKURKETA PARTEKATUA: irakurlea, laburtzailea, laburpena automatikoki irakaslearen pantailan, galderak, estatistikak, jarraipena.
- [ ] Firebase-ko argitaratutako arauak eta erabiltzen diren projectId / PINak bat datozela egiaztatu. Ez ukitu arauak proba barik.

## Lehentasuna 2 — zortzi sarrerak
- [ ] MAKETA02 eredu berbera, goiburua, markoa, logotipoa, JOKOA HASI, MENU NAGUSIRA, JOKOEN TXOKORA ITZULI.
- [ ] Goiko botoiak ez daude bikoiztuta edo gainjarrita.
- [ ] Pantaila osoa funtzionatzen du.
- [ ] BANKUKO JARDUERAK eta NIRE XLSX KARGATU funtzionatzen dute; hasieran karga-zerrendak hutsik.
- [ ] TXANTILOIA DESKARGATU esteka zuzena ageri da joko bakoitzean, botoi bakarra.
- [ ] Zazpi XLSX-fitxategiak deskargatu, bete, kargatu eta jokatu. Txantiloi hutsa ez da partida.

## Lehentasuna 3 — aurretik adostutako zuzenketa zehatzak
- [ ] ARGI: 7. solairuko hautapen anizkoitzaren markak; eskaileraren/solairuen altuera; 50 unitateko katalogotik bertsio zuzena; goiko kontrolak. **Ez berregin frogatutako jokoa.**
- [ ] PANEL EZKUTUAK: kendu goiko ezkerreko puntuazioa; gurpila goiko eskuinean; PRESTAKETA bikoitza kendu; ASMATU! kolore ez-marroia.
- [ ] LETREN ERAZTUNAK: ERANTZUNA hitzaren kolorea; goiburuko esaldi soberakina kendu; titulua erdian; letrak/tipografia eta botoiak; 18 galderako XLSX proba.
- [ ] TRIVIAL: sei kolore bizi; hondo marroirik ez; irakaslearen dado/mugimendu/zuzenketa eskuzkoa eta 6 jokalari ikusgai.
- [ ] BINGO: partaideen kutxa ez-marroia; ikonoak eta filigranak kendu; kartoiak sortu/inprimatu; XLSX gai ez-matematikoak.
- [ ] NOR DA NOR?: V7 makina aurka mantendu; BAI/EZ/ZEHAZTU handiak, azken emaitza eta puntuazioa; kartak ondo bereiztu.
- [ ] DEFINIZIOAK: liburuaren ikonoa, bertsio-zenbakia eta azpititulua kendu; botoi estandarrak; goiko kontrolen kokapena.
- [ ] IRAKURKETA PARTEKATUA: ikasleen esteka indibiduala; irakurketa Chromebookean soilik; laburpen bidalia automatikoki irakaslearen INFORMAZIO PANTAILAn; 1–3 galdera.

## Froga motak eta irteera-irizpidea
1. GitHuben dagoela = **KODEAN**, ez **FROGATUTA**.
2. Benetako nabigatzaile eta XLSX inportazio proba = **FROGATUTA**.
3. Firebase benetako bi erabiltzaileko proba = **FROGATUTA**.
4. Akatsak zuzenduta eta zortzi jokoetako oinarrizko saioak gaindituta soilik proposatu `main` eguneratzea.

## Aurreko froga-baliabideak (ez bikoiztu)
- `proba58-egiaztapena.html`: XLSX fitxategiak.
- `proba58-botoia-egiaztapena.html`: txantiloi-botoia.
- `proba58-baliabide-jatorria.html`: base URL eta baliabideen jatorria.
- `PROBA58_FIREBASE_DIAGNOSTIKOA.md`: Firebase probaren xehetasunak.

**OHARRA:** GitHub bidez 2026-11-29an egiaztatu da PROBA58 main-en aurretik 67 commit zegoela, eta 15 fitxategi berri edo aldatutakoak. Dokumentu honek ez du aurreko akatsak automatikoki konpondutzat ematen.

## 29/11 — Konponketa funtzionalak kodean (PROBA59)
- [x] IRAKURKETA PARTEKATUA irakasle-panelak saioaren eta parte-hartzaileen cacheko snapshotak bereizten ditu; saioaren listener errorea ikusgarri uzten du (`c8a6af2`).
- [x] DEFINIZIOAK Firestore arauetan hirugarren bozketa (`vote2`) baimentzen da, `secondFinalists` zerrendako hautagaientzat soilik (`f4af6c7`).
- [x] Azken bozketa: jatorrizko definizio irabazlea (`winnerId`) ere bozka daiteke, eta hobekuntzen botoak mantentzen dira (`c155d40`).
- [x] Definizioak irakurtzeko baimenak `between2`, `vote2` eta `between3` faseetara zabaldu dira (`4f0d01d`).
- [x] Kodearen baldintzak eta V47 ikasle-bozketa egiaztatu dira: fase3, bi finalistak, jatorrizkoaren botoa eta amaierako hautagaiak bat datoz.
- [ ] **EZ DA FIREBASE-N ARGITARATU:** GitHubeko arau-fitxategia eguneratzea ez da Firebase kontsolako arauak argitaratzea. Ez publikatu proba errealak egin gabe.
- [ ] Joko integratuaren `sarrerak.html` fitxategia (3,7 MB) ez da konektorearen edukitzat deskargagarri; kontuz, V47 fitxategiko konponketa batek ez du automatikoki integratutako bertsioa aldatzen.

## PROBA59 — 29/11: aurkitutako blokeoak eta konponketa zehatzak
- [x] **DEFINIZIOAK V47 / arauen desadostasuna**: `ezizenak` bildumarako ez zegoen berariazko baimenik. Orain aliasaren irakurketa `join` fasera mugatu da, eta alias berria ikaslearen fitxarekin batera transakzio atomikoan sortzen dela eskatzen da.
- [x] **DEFINIZIOAK V47 / ikasle fitxaren egitura**: `ikasleak` dokumentuak erabiltzen duen `nickKey` onartzen da; balioa indizean ikasle horrekin bat datorrela egiaztatzen da.
- [x] **DEFINIZIOAK V47 / berreskuratze-eskaera**: `eskaerak` dokumentuan bidaltzen den `nickKey` onartzen da, eta alias indizea existitzea eskatzen da. Commit `0851cbb`.
- [x] **DEFINIZIOAK V47 / bi fitxen kasua**: fitxa bikoiztuak lehen ikaslearen saio anonimoa heredatzen badu eta beste ezizen batekin sartzen saiatzen bada, fitxa horretako saio anonimoa behin berrabiarazten du eta bigarren aldiz egiaztatzen du. Commit `3825f4d`.
- [ ] **Ez da egiazko Firebase probetan baliozkotu**: bi ikasle, baimen argitaratuak, etapa guztiak eta sarrera bateratuko jokabidea. Arau-fitxategia GitHuben aldatzea ez da Firebase-n argitaratzea.
- [ ] **Erabiltzailearen esku-hartzea Firebase kontsolan beharrezkoa izan daiteke**: segurtasun-arauak proba egokiaren ostean argitaratzea. Ez eskatu sekreturik; ez zabaldu arauak aztertu gabe.

## 29/11 — Erabiltzailearen Firebase kontsolako arauak jaso eta alderatu
- Erabiltzaileak `definizioak` proiektuko Firestore **Rules** pantailako 404 lerroko arau-testua bidali du. Kontsolan agertzen den testua da; ez da berez froga bat saio osoa funtzionatzen ari dela.
- **Arau horietan dagoeneko badaude** `ezizenak`, `ikasleak.nickKey`, `eskaerak.nickKey`, `recuperaciones`, `vote2` bi finalistekin eta `improvedvote` jatorrizko irabazlearekin.
- Arau-testuan `nickPath(id,key)` laguntzailea, `nick`-aren egiaztapen osagarriak eta `showImprovements == true` denean hobekuntzen irakurketa ageri dira. Horiek ez daude modu berean PROBA59 adarreko azken arau-fitxategian. **Ez ordezkatu kontsolako arauak GitHubeko fitxategiarekin!**
- [ ] Egiaztatu kontsolako testua egiazki azken argitaratutako bertsioa dela, argitaratze-fase berririk gabe.
- [ ] Egin bi ikasleren saio errealeko proba, pantaila banatan: PIN → 1/25 → 2/25; gero DEFINIZIOAK bozketa hirukoitza eta hobekuntzak. Horrek erakutsiko du arauak eta frontenda elkarrekin dabiltzan ala ez.
- [ ] PROBA59ko arau-fitxategia eguneratu soilik live arauen baldintza baliagarriak galdu gabe, test bidez egiaztatutako bateratzearekin. `main` adarra ez ukitu.

## 29/11 — PROBA ERREALA GAINDITUTA: DEFINIZIOAK, bi ikasle
- [x] **ERREALKI FROGATUTA ERABILTZAILEAK:** GitHub Pages-eko `sarrerak.html?jokoa=6` irakasle-pantailan `MOLEKULA` kontzeptuko saioa sortu zen; lehen ikaslea fitxa batean sartu eta irakaslearen panela **1/25** izatera pasa zen; bigarren ikaslea beste nabigatzaile/leiho batean sartu eta panela **2/25** izatera pasa zen, bi fitxak okupatuta.
- [x] Lehen bi ikasleen **inskripzioa eta irakaslearekiko sinkronizazioaren oinarrizko kasua** frogatutzat jo. Firebase argitaratuko konfigurazioarekin egin da, ez PROBA59ren aurrebistarekin.
- [ ] Bozketen eta hobekuntzen fase osoak **ez dira frogatutzat jotzen**. Ez erabili 2/25ren frogaren pare.
- Erabiltzailearen erabakia: **ez du proba gehiagorik egingo**. Ez eskatu beste proba eskuzkorik. Gainerako lanak kodearen analisi/egiaztapen automatizatuarekin egin, eta benetan frogatu gabekoak hala identifikatu.

## PROBA59 — Firestore arauen iturri ofizialarekin sinkronizatua
- [x] **GitHubeko arau-fitxategia eguneratu da erabiltzaileak Firebase kontsolatik emandako arau osoarekin.** 404 lerroko jatorrizko testuaren edukia bat dator; amaierako lerro-jauzia alde batera utzita, fitxategiak berdinak dira. Commit: `359718f`.
- [x] Zehazki konparatuta: `ezizenak`, `ikasleak` (`nickKey`), `eskaerak`, `recuperaciones`, `vote2`, `improvedvote`, eta IRAKURKETA PARTEKATUAren bildumak mantendu dira.
- [x] Aurreko abisua ("GitHubeko arauek Firebaseko zuzenketak galduko lituzkete") **konponduta PROBA59 adarrean**. Ez erabili lehenagoko commit zaharrak.
- [x] ERABILTZAILEAK FROGATUTA: DEFINIZIOAK `MOLEKULA` saioan lehen eta bigarren ikasleak irakaslearen panelean 1/25 eta 2/25 gisa agertu dira, GitHub Pageseko bertsio publikoan.
- [ ] **Ez frogatuta:** lehen/azken bozketa guztiak eta hobekuntzen saioa amaieraraino, IRAKURKETA PARTEKATUAren bi ikasleko saioa, eta zortzi sarreren ikuskapen bisuala.
- [ ] **Ez da Firebase kontsolan ezer argitaratu eta ez da `main` aldatu.** Erabiltzaileak ez du proba gehiago egin nahi; ez eskatu.

## PROBA59 — Automatikoki egiaztatzeko tresnak
- [x] `tests/proba59-smoke.test.mjs`: Node.js integratutako test-sistemarekin (kanpo-mendekotasunik eta kosturik gabe), 8 menu-estekak eta irudiak, 7 XLSX bideak/ZIP sinadurak, txantiloi-botoia, Firestore arauen egitura, definizioen bozketa-kontratua eta IRAKURKETAren ikasle/irakasle berrespenak egiaztatzeko testa sortu da. Commit `46d9247`, zuzenketa `c5e63b1`.
- [x] `.github/workflows/proba59-smoke.yml`: PROBA59 adarreko aldaketetan testak abiarazteko workflowa gehitu da. Commit `b5c4cef`.
- [x] GitHuben dauden fitxategiekin **9 egiaztapen estatiko** gurutzatu dira kodez; guztiak ondo. Honek ez du ordezkatzen Node testaren benetako exekuzioa edo nabigatzaileko proba.
- [ ] **Ez dago GitHub Actions exekuziorik oraindik ikusgai** (`actions/runs` kontsultan 0): ez esan CI pasatu dela. GitHub Actions erabilgarri dagoenean logak berrikusi, edota testa lokalki exekutatu.
- [ ] `sarrerak.html` fitxategi erraldoiaren barne-egituraren aldaketak ez dira itsu-itsuan egin: konektoreak edukia hutsik itzultzen du tamainagatik. Main ez ukitu.

## PROBA59 — Mugikorreko prestaketaren botoi gainjartzea
- [x] **KODEAN:** `txantiloiak-prestaketa.css` fitxategian bankuko hiru ekintzen eremua (`#jtBankPilot .jt-bank-tabs`) flex-wrap bidez antolatu da; 570px azpian ekintza bakoitza lerro osoan agertzeko CSS gehitu da. `TXANTILOIA DESKARGATU` botoiaren sakagarria gutxienez 44px da. Commit `6381ebb`.
- [x] **AUTOMATIKOKI FROGATUTA:** egitura honen erregresio-proba gehitu da `tests/proba59-smoke.test.mjs` fitxategian. Commit `568253c`. GitHub Actions `46291534973` **success** emaitzarekin amaitu da.
- [ ] **BISUALKI EZ FROGATUTA:** benetako `sarrerak.html` prestaketa-pantailan ez da screenshot edo gailu bidez egiaztatu. Ez markatu zortzi pantailen gainjartzea erabat konponduta. Ez da `main` aldatu.

## PROBA59 — IRAKURKETA PARTEKATUA: pantaila osoaren konponketa zehatza
- [x] **KODEAN (\`ddb9bc1\`):** \"PANTAILA OSOA\" irakasle-botoiak \`jokoak/08_irak/irakaslea.html\` zuzenean irekitzen denean ere funtzionatzeko \`requestFullscreen\`/`exitFullscreen` erabili ditu; Esc bidez ateratzean botoiaren testua eta `aria-pressed` sinkronizatzen dira.
- [x] **INTEGRAZIOA MANTENDUTA:** irakasle-pantaila iframe batean dagoenean, lehengo `jt-irak-toggle-fullscreen` mezua gurasoari bidaltzen dio; ez da guraso-leihoaren fullscreen logika ordezkatu.
- [x] **KODEAN (\`b301cf2\`):** erregresio-proban bi bide horien presentzia eta Esc egoera egiaztatzen dira.
- [ ] **EZ FROGATUTA BISUALKI:** iframe barruko parent listenerra edo nabigatzaileak fullscreen baimena ematen duen. `sarrerak.html` fitxategi integratuak oraindik aparteko egiaztapena behar du. Ez da `main` aldatu.

## PROBA59 — IRAKURKETA: paragrafo berriko laburpena eta aurreko galdera
- [x] **KODEAN (\`54b9fba\`):** irakasle-pantailako \`render()\`, \`renderQuestionDisplay()\` eta \`renderQuestionTeacher()\` funtzioak zuzendu dira. Aurreko paragrafoko galdera dokumentua Firestore-n oraindik egoteak ez du oraingo paragrafoko laburpena estaltzen.
- [x] **AUTOMATIKOKI FROGATUTA (\`baa6a60\`):** paragrafoko indexaren kontratuaren test estatikoa gehitu da eta GitHub Actions \`46292604819\` exekuzioa **success** emaitzarekin amaitu da.
- [ ] **EZ FROGATUTA:** jokalari errealekin amaierako laburpena eta galdera sekuentzia, eta sarrerak.html barruko aldaera integratua. \`main\` ez da aldatu.

## PROBA59 — ZORTZI JOKOEN FITXATEGI INTEGRATUAN BENETAKO ALDAKETA (29/11)
- [x] GitHub Actions-ek `sarrerak.html` fitxategi osoa ireki ahal izan du (~3,7 MB), nahiz eta elkarrizketako GitHub konektoreak fitxategiaren edukia hutsik eman.
- [x] **BENETAKO KODEAN, `sarrerak.html` barruan:** IRAKURKETA PARTEKATUA jokoko hiru baldintza zuzendu dira; aurreko paragrafoko galderak ezin du hurrengo paragrafoko laburpena estali. Aldaketak 3 eredu zehatzetan bakarrik egin dira eta GitHub Actions-ek PROBA59 adarrera commit-a bultzatu du: `a9ba165`. Ez da `main` aldatu.
- [x] `tests/proba59-smoke.test.mjs`: orain **sarrerak.html bertako** babes-baldintzak egiaztatzen ditu, ez soilik `jokoak/08_irak/irakaslea.html` fitxategikoak. Commit `a4ee5f8`.
- [x] Behin integrazioa eginda, workflow automatikoa berriro **irakurketa hutsera** (`contents: read`) itzuli da, kodea automatikoki berridazten ez jarraitzeko. Commit `1b34ae2`. GitHub Actions run `46294348802`: **success**.
- [ ] **Ez da arakatzailean zuzenean egiaztatu** laburpenaren trantsizioa, eta ez dira zortzi jokoen fluxu guztiak automatikoki frogatu. Ez argitaratu `main`-era horiek konpondu/frogatu gabe. Erabiltzaileari ez eskatu beste proba eskuzkorik.
