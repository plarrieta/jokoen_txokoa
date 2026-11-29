# JOKOEN TXOKOA — Egiaztapen ofiziala (2026-11-29)

## Egiaztatutako egoera
- `index.html` fitxategiak 8 jokoak erakusten ditu, `sarrerak.html?jokoa=0..7` loturekin.
- Hasierako menuan `MAKETA01` etiketa dago oraindik (ez da bertsio ofizial gisa baliozkotu).
- `sarrerak.html` fitxategia badago, baina konektorearen edukia hutsik itzuli da; ez da bere barne-kodea aztertu.

## Blokeatzaileak (probak egiteko, ez konpondutzat eman)
1. Irakasleak saioa irekitzen du, PINa azaltzen da; lehen ikaslea sartzen da eta bere izena irakaslearen panelean agertu behar da.
2. Bigarren ikaslea nabigatzaile/pestaila/Chromebook independente batetik sartzen da, lehenengo ikaslea deskonektatu gabe. Biak agertu behar dira.
3. Ikaslearen leiho ezkutua eta Edge erabilita, saio bereko parte-hartzaileak ikusgai daude.
4. Izena/apodoa errepikatzen bada, erabiltzaile-ID desberdina sortu edo mezu argia erakutsi, ez blokeatu beste ikasleak.
5. Irakasle/ikasle goiko kontrolen bikoizketarik edo gainjartzerik ez dago.
6. Jokoaren fase-aldaketak, botoak eta erantzunak Firebase bidez bi aldeetan sinkronizatzen dira, baimen-arauek beharrezko irakurketak eta idazketak ahalbidetuta.
7. Firebase-konfigurazio eta bertsio bera irakaslearen eta ikaslearen orrialdeetan dago.

## Zortzi jokoen prestaketa
- `BANKUKO JARDUERAK`, `NIRE XLSX KARGATU` eta `TXANTILOIA DESKARGATU` sarbideak.
- Deskargatutako XLSX txantiloiak benetako inportatzailearen zutabeak eta baliozkotzeak errespetatu behar ditu.
- `JOKOEN TXOKORA ITZULI` eta `MENU NAGUSIRA` kokapen koherentea.
- Pantaila osoaren botoia funtzionatzen du.
- Adibide-datuak ez dira aurrez kargatutako erabiltzailearen jarduera gisa agertzen.
- 0 €-ko erabilera: erregistrorik gabe ariketen bankua eta tokiko XLSX karga.

## Oharra
Dokumentu honek proba-irizpideak jasotzen ditu; ez du esan nahi arazoak konponduta daudenik. `main` adarra ez da aldatu.
