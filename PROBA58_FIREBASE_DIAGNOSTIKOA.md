# PROBA58 — Firebase ikasle/irakasle diagnostikoa

Data: 2026-11-29. **Kodea ikuskatu da; ez da benetako Firebase saio-probarik egin.** Aldaketak ez dira `main` adarrera eraman behar proba praktikoak egin arte.

## Azterketa estatikoa (IRAKURKETA PARTEKATUA)

- `jokoak/08_irak/index.html`: ikasleak `signInAnonymously` + `browserSessionPersistence` erabiltzen ditu. `runTransaction` bidez `irakurketa_saioak/{pin}` dokumentuko `participantCount` handitzen da eta, transakzio berean, `irakurketa_saioak/{pin}/partehartzaileak/{uid}` sortzen da.
- Ikaslearen interfazea ez da `ERREGISTRATUTA` egoerara pasatzen transakzioa amaitu aurretik. Ondoren `getDoc` egiaztapena egiten du; ez da irakaslearen pantailako agerpenaren froga.
- Bigarren fitxak lehenengoaren UID bera erabiltzen badu eta ezizen desberdina badu, ikasle-kodeak `ANON_UID_COLLISION` detektatu eta behin `signOut` + `signInAnonymously` egiten du. Bi ikasleek ezizen bera erabiltzen badute, ez dago bereizketa-bermerik.
- `jokoak/08_irak/irakaslea.html`: irakasleak **bilduma osoa** entzuten du `onSnapshot(collection(...,'partehartzaileak'))` bidez; ez du `joinedAt` eremuko `orderBy` iragazkirik erabiltzen, eta falta diren datak tokian ordenatzen ditu. `participantCount` eta benetako dokumentu-kopurua desberdinak direnean diagnostikoa bistaratzen du.
- `V02_JOKOAK/IRAKURKETA_PARTEKATUA/FIRESTORE_ARAUAK_V24_OSOAK.txt` fitxategiak irakasleari `partehartzaileak` bildumarako `list` baimena ematen dio eta ikaslearen sarrera transakzio bateratua eskatzen du. **Ez dakigu fitxategi horretako arauak Firebase kontsolan benetan argitaratuta dauden.**
- Proba bateratuaren `sarrerak.html` fitxategia handia da; haren txertatutako ikasle/irakasle bideak eta proiektuaren Firebase konfigurazioa benetako saioan egiaztatu behar dira. Aplikazioaren zenbait kopia egoteak bertsio-desadostasuna sor dezake.

## Proba sekuentzialak, datu pertsonalik gabe

1. Irakasleak **PROBA58en bertan** saio berria sortu; pantailan PINa eta `IKASLEAK: 0 / 25` agertu.
2. Ikasle A beste nabigatzaile/fitxa batean sartu, ezizen bakarrarekin (`IKASLE_A`). Egiaztatu ikaslearen `ERREGISTRATUTA` mezua eta irakaslearen zerrendan agerpena.
3. Ikasle B bigarren fitxan sartu, `IKASLE_B` ezizenarekin. Egiaztatu bi ezizenak eta `2 / 25`. Ez erabili bi pantailatan ikasle beraren kontua egiaztapen hori egiteko.
4. Errepikatu B proba Edge-en, eta gero leiho pribatuan. Emaitza bakoitza banaka jaso.
5. Irakaslearen pantailak `KONEXIO-ERROREA` edo `FIRESTORE KONTAGAILUA` erakusten badu, jaso testu zehatza. Ikasleak `permission-denied` jasotzen badu, egiaztatu proiektuko arau argitaratuak.
6. Ikaslea `ERREGISTRATUTA` baina irakaslea `0 / 25` bada, ikaslearen fitxako PINa eta irakaslearena berdinak diren, baita bi fitxek Firebase `projectId` bera duten egiaztatu. Ez argitaratu API gakoak edo pasahitzak diagnostikoan.

| Proba | Emaitza | Oharrak |
|---|---|---|
| A sartzen da eta agertzen da | EGIN GABE | |
| B fitxa berri batean sartzen da | EGIN GABE | |
| Edge | EGIN GABE | |
| Leiho pribatua | EGIN GABE | |
| Irakasleko izen/zerrenda eguneratzea | EGIN GABE | |
| DEFINIZIOEN TXAPELKETA fluxua | EGIN GABE | |

## Erabakiak

Ez aldatu Firebase arauak edo erabiltzaile-identifikazioa sintoma bakar baten arabera. Lehenik egiaztatu **argitaratutako** arauen eta fitxategiko arauen arteko berdintasuna, eta lotutako bi pantailen `projectId` eta `pin` berdinak direla. Ez dira benetako ikasleen izenak behar.

## 29/11 — Panelaren diagnostiko iraunkorra

- [x] `jokoak/08_irak/irakaslea.html` fitxategiko `render()` funtzioak jada ez du `status-conn` balioa zuzenean gainidazten: `showEnrollmentDiagnostics()` erabiltzen du (commit `88ea61e`).
- [x] Horrek saioaren kontagailu-desadostasunaren abisua edo parte-hartzaileen listener-ak jakinarazitako konexio-errorea ezabatzea saihesten du, adibidez irakurlea aukeratzean panela berriro marrazten bada.
- [ ] Benetako saioan egiaztatu errore-mezuak mantentzen direla, eta irakaslearen zerrenda ikasleen izen-ematearekin sinkronizatzen dela. Ez da oraindik nabigatzailean probatu.

## 29/11 — Cacheko datuak eta zerbitzariko zerrenda bereiztea

- [x] `jokoak/08_irak/irakaslea.html`: parte-hartzaileen `onSnapshot` entzungailuak `includeMetadataChanges:true` erabiltzen du, `snapshot.metadata.fromCache` aldaketak ere jasotzeko (commit `29355fe`).
- [x] Zerrenda cachetik badator, `KACHEKO DATUAK` agertzen da. Zerbitzaritik datorrenean, kontagailuaren eta ikusgai dauden dokumentuen arteko diagnostiko normala itzultzen da.
- [ ] Benetako proba: bi gailu, irakaslearen nabigatzailea eta ikaslearena; sare-konexioaren eta Firestore arauen egoera egiaztatu. Cacheko datuak izatea ez da, berez, Firebase arauen hutsegitearen froga.

## 29/11 — Sarrera bateratuko irakasle-panelaren sinkronizazioa

- [x] Egiaztatuta: `sarrerak.html` fitxategiak `jt-irak-functional-proba32` scriptaren barruan irakaslearen HTML osoa dauka `gameDocument` gisa, eta `iframe.srcdoc` bidez abiarazten du. Beraz, `jokoak/08_irak/irakaslea.html`-en egindako aldaketak **ez dira automatikoki** sarrera bateratuan azaltzen.
- [x] `sarrerak.html`-ko txertatutako irakasle-kodeari parte-hartzaileen zerbitzariko kontagailua, cachearen detekzioa (`includeMetadataChanges`) eta listener erroreen diagnostikoa gehitu zaizkio (commit `86b2162`). Kanpoko egitura, CSS, Firebase arauak eta beste zazpi jokoak ez dira aldatu.
- [x] Txertatutako `gameDocument` katea JSON deskodetu, aldaketak zortzi aingura bakarretan aplikatu eta berriro kodetu da; kanpoko HTMLaren aurreko/ondorengo edukia bytez berdin mantendu da.
- [ ] Nabigatzaileko benetako proba: menu nagusitik IRAKURKETA PARTEKATUA ireki eta irakaslearen kontrolak, PINa, bi ikasleen zerrenda eta cache/errore abisuak egiaztatu. Ez dago zuzeneko Firebase probaren frogarik.
- [ ] Ikaslearen esteka bereizia eta `DEFINIZIOEN TXAPELKETA`ren fitxa-bikoizketa bereiz aztertu; irakaslearen integrazioaren konponketak ez ditu bi bide horiek automatikoki egiaztatzen.
