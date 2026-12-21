---
title: "Bitsocial og ZeroNet"
description: "En sammenligning af ZeroNet og forummet ZeroTalk med Bitsocial om hosting hos andre brugere, retten til at udgive indlæg, spambekæmpelse og hvad der sker, når ejeren går offline."
---

# Bitsocial og ZeroNet

Med [ZeroNet](https://github.com/HelloZeroNet/ZeroNet) kan besøgende på et websted hente filerne fra hinanden og dele dem med den næste besøgende. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) er et forum bygget på ZeroNet med tråde, svar og positive stemmer ligesom [Seedit](/apps/seedit/).

Både i ZeroTalk og Bitsocial kan læserne hjælpe med at holde en diskussion online. Hvad sker der, hvis ejerens node går offline? I ZeroTalk kan skribenter, der allerede har tilladelse, fortsætte med at udgive indlæg via andre noder. I Bitsocial kan læserne stadig dele kopier, men nye svar må vente på, at fællesskabets node kommer online igen.

## Sådan fungerer ZeroNet

- **Websteder.** Et websteds adresse er afledt af en offentlig nøgle. Ejeren signerer en fil med navnet `content.json`, som indeholder en liste over webstedets filer og deres hashværdier. Noderne tjekker signaturen og hashværdierne, inden de accepterer en opdatering. ZeroNet bruger Bitcoins adresse- og signaturformater uden at gemme websteder eller opdateringer på Bitcoins blockchain. Se [ofte stillede spørgsmål om ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Søgning efter noder.** Den lokale ZeroNet-klient spørger BitTorrent-trackere, hvilke noder der deler webstedet. Klienten henter filerne fra disse noder, leverer dem til andre besøgende og henter ændringer, efterhånden som webstedet opdateres. Browseren åbner den lokale klients webgrænseflade.
- **Flere skribenter.** Webstedets ejer kan give andre nøgler lov til at signere filer i bestemte mapper. Webstedets [regler for brugerindhold](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) kan begrænse filnavne og filstørrelser, angive hvilke certifikatudstedere der accepteres, og blokere enkelte skribenter.
- **Forumindlæg.** I [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) har hver skribent en mappe med en fil, der hedder `data.json`. Når nogen svarer, [skriver og udgiver klienten opdateringen](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Noderne kan selv kontrollere skribentens signatur og certifikat ud fra forummets regler.

## Forskelle

### Hvem godkender et svar?

![ZeroTalk — Forfatter → Signeret fil → Peers tjekker. Bitsocial — Forfatter → Signeret svar → Node tjekker.](/img/diagrams/zeronet.svg)

Ejeren af et ZeroTalk-forum fastsætter reglerne på forhånd. Når en skribent har et certifikat fra en godkendt udsteder, behøver hverken udstederen eller webstedets ejer at signere hvert enkelt svar. Noder, der har webstedets regler, kan acceptere skribentens nye fil direkte. Ejeren bestemmer stadig over ændringer på selve webstedet, herunder hvilke udstedere det har tillid til.

I Bitsocial signerer skribenten svaret og sender det til fællesskabets node. Noden tjekker udgivelsen, kører fællesskabets kontrol og afgør, om svaret skal med. Andre noder kan sprede resultatet, men det at dele et fællesskabs indhold giver dem ikke ret til at godkende indlæg på dets vegne. Se [Peer-to-peer-protokollen](/peer-to-peer-protocol/).

### Spambekæmpelse

[Eksempelkonfigurationen for ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) accepterer certifikater fra `zeroid.bit` og `kxoid.bit` og tildeler som standard hver skribent 20.000 byte. Reglerne kan give en skribent mere plads eller udelukke vedkommende helt. En ny bruger har brug for en udsteder, som webstedet har tillid til, selv om mange noder deler forummet. Andre ZeroNet-websteder kan vælge andre regler.

Bitsocial-brugere kan generere et nøglepar lokalt. Den, der driver et fællesskab, kan køre sin egen kode, inden et indlæg godkendes. Et fællesskab kan for eksempel bede nye skribenter om at løse en captcha ved deres første indlæg og lade dem, der har bidraget før, springe den over. Se [Tilpassede spamkontroller](/custom-challenges/).

### Hvad forbliver online?

En ZeroNet-node gemmer en lokal kopi af webstedet, inklusive koden, der viser det. En besøgende kan genåbne hentede sider offline. En ny besøgende skal stadig kunne få kontakt til en node med filerne.

I Bitsocial er fællesskabet og appen adskilt. [5chan](/apps/5chan/) og Seedit kan vise det samme fællesskab med forskellige layout. Hvis fællesskabets node stopper, kan andre noder dele den senest udgivne version, så længe den signerede datapost er gyldig. Selv efter udløb kan en læser med et indlægs indholds-id hente det, hvis en node har gemt det. Se [Hvor indlæg gemmes, og hvor længe de er tilgængelige](/content-persistence/).

### Browser

Med den sædvanlige opsætning af ZeroNet kører en særskilt klient på den besøgendes computer. Bitsocial-apps kan køre en peer-to-peer-node direkte i en browserfane. Brugere på computer kan også hjælpe med at dele indhold fra de fællesskaber, de læser med i. Se [Peer-to-peer i browseren](/browser-p2p/).

## Projektstatus

Det [seneste commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) på standardgrenen i ZeroNets oprindelige kodelager er fra den 25. januar 2021. Denne sammenligning dækker den klient og det oprindelige ZeroTalk-eksempel. Forgreninger som [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) har deres egen udviklingshistorik.

## Sammenligning

| Spørgsmål              | ZeroNet og ZeroTalk                                                                 | Bitsocial                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Kategori               | Peer-to-peer-websteder, herunder fora                                               | Peer-to-peer-netværk for fællesskaber                                         |
| Identitet              | Webstedets nøgler og i ZeroTalk skribenternes certificerede nøgler                  | Ed25519-nøglepar til brugere og fællesskaber                                  |
| Hvor indlæg gemmes     | I skribenternes filer, som kopieres af de noder, der deler webstedet                | På fællesskabets node og de noder, der deler indholdet                        |
| Hvem godkender indlæg? | Hver node tjekker webstedets signerede regler                                       | Fællesskabets node                                                            |
| Spambekæmpelse         | Godkendte udstedere, filbegrænsninger og udelukkelser i ZeroTalk                    | Hvert fællesskab vælger sine egne kontroller                                  |
| Ejerens node offline   | Certificerede skribenter kan fortsætte med at udgive via andre noder                | Noder kan dele kopier, men nye indlæg må vente                                |
| Browser                | Webgrænseflade fra en lokal klient                                                  | Peer-to-peer-node i en browserfane                                            |
| Vigtigste afvejning    | Man kan fortsætte uden ejeren, men nye brugere er afhængige af en godkendt udsteder | Fleksible kontroller af hvert indlæg, men fællesskabets node skal være online |
