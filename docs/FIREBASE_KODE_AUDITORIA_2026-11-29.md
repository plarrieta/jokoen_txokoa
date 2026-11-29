# JOKOEN TXOKOA — Firebase kode-auditoria (2026-11-29)

**Adarra:** `revision-oficial-firebase-20261129` · **Aztertutako fitxategia:** `sarrerak.html` (blob `c0f173633a39e4bb20e62c1c622084e155270fa4`, ~3.7 MB). **Egoera:** kodearen ikuskapena; ez da nabigatzailean/Firebase sarean proba errealik egin.

## Aurkikuntza 1 — DEFINIZIOEN TXAPELKETA: ikasleen identitate partekatua (lehentasun handia)

- Jokoaren Firebase 11.10.0 modulua `initializeApp`, `getAuth`, `signInAnonymously` eta Firestore erabiliz abiarazten da. **Ez da auth persistence esplizituki konfiguratzen**.
- `v34enter`-en, `if(!auth.currentUser) await signInAnonymously(auth)` egiten da, ondoren `uid=auth.currentUser.uid` eta `saioak/{pin}/ikasleak/{uid}` bilatzen dira.
- UID horrekin aurretik izen desberdina badago, `Gailu honetan beste izen bat erregistratuta dago.` errorea ematen du.
- Firebase Web Auth-en lehenetsitako local persistence egonez gero, **nabigatzaile/profil bereko hainbat fitxak UID bera parteka dezakete**. Horrek erabiltzailearen «bigarren fitxak jada ikasle bat dago» behaketarekin bat egiten du. Hipotesi sendoa da, baina ez da zuzeneko test batez egiaztatu.
- Irakasleak `onSnapshot(collection(db,'saioak',pin,'ikasleak'))` entzuten du. Ikaslearen txertaketa `writeBatch` bidez egiten da. Irakasleak izena ikusten ez badu, egiaztatu batch-commit arrakastatsua, kontu/proiektu bera, listener errorea eta Firestore arauak.

### Konponketa proposatua (oraindik ez aplikatua)
- Ikaslearen eta irakaslearen saioak nabigatzaile-fitxen artean bereizi behar dira: erabili `browserSessionPersistence` **saioa hasi aurretik**, eta ziurtatu irakaslearen fitxak ez duela ikaslearen autentifikazioa aldatzen.
- Aukera seguruena: irakaslearen eta ikaslearen sarrerak URL bereizietan edo aplikazio Firebase izendatu eta auth instantzia bereizietan kudeatu, benetako arauekin probatu ondoren.
- Egin bi ikasleren proba fitxa independentetan, ezizen ezberdinekin. `auth.currentUser.uid` balioak ez dira berdinak izan behar; irakaslearen listener-ak bi dokumentu ikusi behar ditu.
- Nickname-bikoiztasuna behar bezala tratatu; kontua berreskuratzea eta ikasle berria sartzea ez dira gauza bera.

## Aurkikuntza 2 — IRAKURKETA PARTEKATUA: kanpoko Firebase konfigurazioa

- Integratutako jokoak `<script src="firebase-config.js"></script>` eskatzen du, eta ondoren `const cfg=window.IP_FIREBASE_CONFIG` irakurtzen du.
- GitHub konektorearen `fetch_file` deian, **erroko `firebase-config.js` fitxategiak 404 itzuli du**. Ez da fitxategi bera frogatu beste bide batean edo argitaratutako gunearen sare-panelean.
- `cfg.apiKey`, `cfg.appId` edo `cfg.projectId` falta badira, kodeak `Bete firebase-config.js` errorea jaurtitzen du; beraz, irakasle/ikasle sinkronizazioaren oinarrizko blokeatzailea izan liteke.
- Beste fitxategi hauek ere erreferentziatzen dira: `xlsx-reader.js`, `emaitzak-export.js`, `estiloa-v19.css`, `jt_irak_bateratua.css`. Egiaztatu sarean 200/404 erantzunak.
- Irakaslearen panelak `irakurketa_saioak/{pin}/partehartzaileak` kontsulta `orderBy('joinedAt')` bidez entzuten du. Egiaztatu ikasle bakoitzaren alta bide eta proiektu berean egiten dela.
- Kodeak `kontrola/egoera` dokumenturako `permission-denied` kasua jasotzen du, eta berariaz adierazten du arau eguneratzea falta izan daitekeela. **Firestore arauak ez dira oraindik ikuskatu**.

## Ondorengo egiaztapen objektiboak

1. Browser DevTools Network: `firebase-config.js` eta bestelako baliabideak 200/404.
2. Firebase Console → Authentication: anonimoko sarrerak gaituta.
3. Firebase Console → Firestore: irakasleak sortutako PIN dokumentua eta bi UID desberdinen parte-hartzaile dokumentuak.
4. Firestore Security Rules: irakaslearen `list` eta ikaslearen `create` baimenak proiektu eta bilduma berean.
5. Firestore listener error callbacks: `permission-denied`, `unavailable` edo arau/indize akatsak.
6. Chrome eta Edge, leiho pribatuak eta bi Chromebook, aldi berean.

## Arrisku- eta argitalpen-erabakia

`sarrerak.html` oso handia da eta 8 jokoen JavaScript eta HTML kapsulatzen ditu. Konfigurazio zuzena eta Firestore arauak egiaztatu gabe 3.7MB-ko orria ordezkatzeak atzerapen arriskua dakar. **Ez aldatu `main`; frogatu konponketa adar bereizi batean eta proba errealarekin.**

## Egiaztatuta / ez egiaztatuta

- **Egiaztatuta kodean:** `saioak/{pin}/ikasleak` eta `irakurketa_saioak/{pin}/partehartzaileak` entzuleak; txertaketa-bideak; fitxategi-konfigurazio erreferentziak; errore-mezuak.
- **Ez egiaztatuta:** zuzeneko Firestore konexioa, rules argitaratuak, ikasleek benetan jasotako UIDak, `firebase-config.js` argitaratutako webgunean egotea, arazoaren behin betiko jatorria.
