---
title: "Bitsocial og ZeroNet"
description: "En sammenligning av ZeroNet og forumet ZeroTalk med Bitsocial om hvordan noder deler innhold, hvem som kan publisere, hvordan spam stoppes og hva som skjer når eieren kobler seg fra."
---

# Bitsocial og ZeroNet

Med [ZeroNet](https://github.com/HelloZeroNet/ZeroNet) kan besøkende på et nettsted laste ned filene fra hverandre og dele dem med neste besøkende. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) er et forum bygd på ZeroNet med tråder, svar og oppstemmer, omtrent som [Seedit](/apps/seedit/).

Både i ZeroTalk og Bitsocial kan leserne bidra til å holde en diskusjon tilgjengelig på nettet. Hva skjer hvis eierens node kobles fra? I ZeroTalk kan skribenter som allerede har tillatelse, fortsette å publisere via andre noder. I Bitsocial kan leserne fortsatt dele kopier, men nye svar må vente til fellesskapets node er på nett igjen.

## Slik fungerer ZeroNet

- **Nettsteder.** Adressen til et nettsted er avledet fra en offentlig nøkkel. Eieren signerer en fil kalt `content.json` som viser filene på nettstedet og hashverdiene deres. Nodene sjekker signaturen og hashverdiene før de godtar en oppdatering. ZeroNet bruker Bitcoins adresse- og signaturformater uten å lagre nettsteder eller oppdateringer på Bitcoins blokkjede. Se [vanlige spørsmål om ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Finne noder.** Den lokale ZeroNet-klienten spør BitTorrent-sporere hvilke noder som deler nettstedet. Klienten laster ned filene fra disse nodene, leverer dem til andre besøkende og henter endringer etter hvert som nettstedet oppdateres. Nettleseren åpner nettgrensesnittet til den lokale klienten.
- **Flere skribenter.** Eieren av nettstedet kan gi andre nøkler rett til å signere filer i bestemte mapper. Nettstedets [regler for brukerinnhold](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) kan begrense filnavn og filstørrelser, angi hvilke sertifikatutstedere som godtas, og blokkere enkelte skribenter.
- **Foruminnlegg.** I [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) har hver skribent en mappe med en fil som heter `data.json`. Når noen svarer, [skriver og publiserer klienten oppdateringen](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Nodene kan selv sjekke skribentens signatur og sertifikat opp mot forumreglene.

## Forskjeller

### Hvem godkjenner et svar?

![ZeroTalk — Forfatter → Signert fil → Noder sjekker. Bitsocial — Forfatter → Signert svar → Node sjekker.](/img/diagrams/zeronet.svg)

Eieren av et ZeroTalk-forum fastsetter reglene på forhånd. Når en skribent har et sertifikat fra en godkjent utsteder, trenger verken utstederen eller eieren av nettstedet å signere hvert svar. Noder som har reglene for nettstedet, kan godta skribentens nye fil direkte. Eieren bestemmer fortsatt over endringer på selve nettstedet, inkludert hvilke utstedere nettstedet stoler på.

I Bitsocial signerer skribenten svaret og sender det til fellesskapets node. Noden sjekker publiseringen, kjører fellesskapets kontroll og avgjør om svaret skal tas med. Andre noder kan spre resultatet, men det å dele innholdet gir dem ikke rett til å godkjenne innlegg på vegne av fellesskapet. Se [Peer-to-peer-protokollen](/peer-to-peer-protocol/).

### Spambeskyttelse

[Eksempeloppsettet for ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) godtar sertifikater fra `zeroid.bit` og `kxoid.bit` og gir som standard hver skribent 20 000 byte. Reglene kan gi en skribent mer plass eller utestenge vedkommende helt. En nykommer trenger en utsteder som nettstedet stoler på, selv om mange noder deler forumet. Andre ZeroNet-nettsteder kan velge andre regler.

Bitsocial-brukere kan generere et nøkkelpar lokalt. Den som driver et fellesskap, kan kjøre egen kode før et innlegg godkjennes. Et fellesskap kan for eksempel be en som skriver for første gang, om å løse en captcha og la dem som har bidratt før, slippe. Se [Tilpassede spamkontroller](/custom-challenges/).

### Hva forblir på nett?

En ZeroNet-node lagrer en lokal kopi av nettstedet, inkludert koden som viser det. En besøkende kan åpne nedlastede sider på nytt uten nettforbindelse. En ny besøkende må fortsatt kunne nå en node med filene.

I Bitsocial er fellesskapet og appen atskilt. [5chan](/apps/5chan/) og Seedit kan vise det samme fellesskapet med ulik utforming. Hvis fellesskapets node stopper, kan andre noder dele den sist publiserte versjonen så lenge den signerte dataposten er gyldig. Selv etter at den er utløpt, kan en leser med innholds-ID-en til et innlegg hente det hvis en node har tatt vare på det. Se [Hvor innlegg lagres og hvor lenge de er tilgjengelige](/content-persistence/).

### Nettleser

Med det vanlige oppsettet for ZeroNet kjører en egen klient på maskinen til den besøkende. Bitsocial-apper kan kjøre en peer-to-peer-node direkte i en nettleserfane. Brukere på datamaskin kan også hjelpe til med å spre innholdet i fellesskapene de leser. Se [Peer-to-peer i nettleseren](/browser-p2p/).

## Prosjektstatus

Den [siste innsjekkingen](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) på standardgrenen i det opprinnelige kodelageret til ZeroNet ble gjort 25. januar 2021. Denne sammenligningen gjelder den klienten og det opprinnelige ZeroTalk-eksemplet. Avgreninger som [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) har sin egen utviklingshistorikk.

## Sammenligning

| Spørsmål                 | ZeroNet og ZeroTalk                                                                       | Bitsocial                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Kategori                 | Peer-to-peer-nettsteder, inkludert forum                                                  | Peer-to-peer-nettverk for fellesskap                                          |
| Identitet                | Nettstedets nøkler og i ZeroTalk skribentenes sertifiserte nøkler                         | Ed25519-nøkkelpar for brukere og fellesskap                                   |
| Hvor innlegg lagres      | I skribentenes filer som kopieres av nodene som deler nettstedet                          | På fellesskapets node og nodene som deler innholdet                           |
| Hvem godkjenner innlegg? | Hver node sjekker nettstedets signerte regler                                             | Fellesskapets node                                                            |
| Spambeskyttelse          | Godkjente utstedere, filbegrensninger og utestengelser i ZeroTalk                         | Hvert fellesskap velger sine egne kontroller                                  |
| Eierens node frakoblet   | Sertifiserte skribenter kan fortsette å publisere via andre noder                         | Nodene kan dele kopier, men nye innlegg må vente                              |
| Nettleser                | Nettgrensesnitt fra en lokal klient                                                       | Peer-to-peer-node i en nettleserfane                                          |
| Viktigste avveining      | Publisering kan fortsette uten eieren, men nykommere er avhengige av en godkjent utsteder | Fleksible kontroller av hvert innlegg, men fellesskapets node må være på nett |
