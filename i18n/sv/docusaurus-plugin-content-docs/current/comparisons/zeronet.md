---
title: "Bitsocial och ZeroNet"
description: "En jämförelse av ZeroNet och dess forum ZeroTalk med Bitsocial om hur noder tillhandahåller innehåll, vem som får publicera, hur spam stoppas och vad som händer när ägaren går offline."
---

# Bitsocial och ZeroNet

Med [ZeroNet](https://github.com/HelloZeroNet/ZeroNet) kan besökare på en webbplats hämta filerna från varandra och dela dem med nästa besökare. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) är ett forum som bygger på ZeroNet och har trådar, svar och uppröster, ungefär som [Seedit](/apps/seedit/).

Både i ZeroTalk och i Bitsocial kan läsare hjälpa till att hålla en diskussion tillgänglig på nätet. Vad händer om ägarens nod går offline? I ZeroTalk kan skribenter som redan har behörighet fortsätta publicera via andra noder. I Bitsocial kan läsarna fortfarande dela kopior, men nya svar får vänta tills gruppens nod är tillgänglig igen.

## Så fungerar ZeroNet

- **Webbplatser.** Adressen till en webbplats härleds från en publik nyckel. Ägaren signerar en fil med namnet `content.json` som listar webbplatsens filer och deras hashvärden. Noderna kontrollerar signaturen och hashvärdena innan de godtar en uppdatering. ZeroNet använder Bitcoins adress- och signaturformat utan att lagra webbplatser eller uppdateringar i Bitcoins blockkedja. Se [vanliga frågor om ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Hitta noder.** Den lokala ZeroNet-klienten frågar BitTorrent-spårare vilka noder som tillhandahåller webbplatsen. Den hämtar filer från dessa noder, delar dem med andra besökare och hämtar ändringar när webbplatsen uppdateras. Webbläsaren öppnar den lokala klientens webbgränssnitt.
- **Flera skribenter.** Webbplatsens ägare kan ge andra nycklar rätt att signera filer i vissa kataloger. Webbplatsens [regler för användarinnehåll](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) kan begränsa filnamn och filstorlekar, ange vilka certifikatutfärdare som godtas och blockera enskilda skribenter.
- **Foruminlägg.** I [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) har varje skribent en katalog med en fil som heter `data.json`. När någon svarar [skriver och publicerar klienten uppdateringen](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Noderna kan själva kontrollera skribentens signatur och certifikat mot forumets regler.

## Skillnader

### Vem godkänner ett svar?

![ZeroTalk — Skribent → Signerad fil → Noder granskar. Bitsocial — Skribent → Signerat svar → Nod granskar.](/img/diagrams/zeronet.svg)

Ägaren till ett ZeroTalk-forum bestämmer reglerna i förväg. När en skribent har ett certifikat från en godkänd utfärdare behöver varken utfärdaren eller webbplatsens ägare signera varje svar. Noder som har webbplatsens regler kan godta skribentens nya fil direkt. Ägaren bestämmer fortfarande över ändringar av själva webbplatsen, inklusive vilka utfärdare den litar på.

I Bitsocial signerar skribenten svaret och skickar det till gruppens nod. Noden granskar publiceringen, kör gruppens kontroll och avgör om svaret ska tas med. Andra noder kan sprida resultatet, men att dela en grupps innehåll ger dem inte rätt att godkänna inlägg åt gruppen. Se [Peer-to-peer-protokollet](/peer-to-peer-protocol/).

### Spamskydd

[Exempelkonfigurationen för ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) godtar certifikat från `zeroid.bit` och `kxoid.bit` och ger som standard varje skribent 20 000 byte. Reglerna kan ge en skribent mer utrymme eller stänga av skribenten helt. En nykomling behöver en utfärdare som webbplatsen litar på, även om många noder delar forumet. Andra ZeroNet-webbplatser kan välja andra regler.

Bitsocial-användare kan skapa ett nyckelpar lokalt. Den som driver en grupp kan köra egen kod innan ett inlägg godkänns. En grupp kan till exempel kräva att den som skriver för första gången löser en captcha och låta återkommande skribenter slippa. Se [Anpassade spamkontroller](/custom-challenges/).

### Vad finns kvar på nätet?

En ZeroNet-nod sparar en lokal kopia av webbplatsen, inklusive koden som visar den. En besökare kan öppna hämtade sidor igen utan internetanslutning. En ny besökare behöver fortfarande nå en nod som har filerna.

I Bitsocial är gruppen och appen separata. [5chan](/apps/5chan/) och Seedit kan visa samma grupp med olika layout. Om gruppens nod stannar kan andra noder dela den senast publicerade versionen så länge dess signerade post är giltig. Även när giltighetstiden har gått ut kan den som har ett inläggs innehållsidentifierare hämta inlägget om någon nod har sparat det. Se [Var inlägg lagras och hur länge de finns kvar](/content-persistence/).

### Webbläsare

I en vanlig ZeroNet-installation körs en separat klient på besökarens dator. Bitsocial-appar kan köra en peer-to-peer-nod direkt i en flik i webbläsaren. Datoranvändare kan också hjälpa till att sprida innehåll från de grupper de läser. Se [Peer-to-peer i webbläsaren](/browser-p2p/).

## Projektstatus

Den [senaste incheckningen](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) på standardgrenen i ZeroNets ursprungliga kodarkiv gjordes den 25 januari 2021. Jämförelsen gäller den klienten och det ursprungliga ZeroTalk-exemplet. Förgreningar som [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) har sin egen utvecklingshistorik.

## Jämförelse

| Fråga                  | ZeroNet och ZeroTalk                                                                   | Bitsocial                                                               |
| ---------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Kategori               | Peer-to-peer-webbplatser, inklusive forum                                              | Peer-to-peer-nätverk för grupper                                        |
| Identitet              | Webbplatsens nycklar och i ZeroTalk skribenternas certifierade nycklar                 | Ed25519-nyckelpar för användare och grupper                             |
| Var inlägg lagras      | I skribenternas filer som kopieras av noderna som delar webbplatsen                    | På gruppens nod och de noder som delar innehållet                       |
| Vem godkänner inlägg?  | Varje nod kontrollerar webbplatsens signerade regler                                   | Gruppens nod                                                            |
| Spamskydd              | Godkända utfärdare, filbegränsningar och avstängningar i ZeroTalk                      | Varje grupp väljer sina egna kontroller                                 |
| Ägarens nod offline    | Certifierade skribenter kan fortsätta publicera via andra noder                        | Noderna kan dela kopior, men nya inlägg får vänta                       |
| Webbläsare             | Webbgränssnitt från en lokal klient                                                    | Peer-to-peer-nod i en webbläsarflik                                     |
| Viktigaste avvägningen | Det går att publicera utan ägaren, men nykomlingar är beroende av en godkänd utfärdare | Flexibla kontroller av varje inlägg, men gruppens nod måste vara online |
