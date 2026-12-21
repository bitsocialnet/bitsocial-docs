---
title: "Bitsocial och Usenet"
description: "En jämförelse av Usenets diskussionsgrupper med Bitsocials grupper om hur man startar en grupp, modererar svar och håller diskussioner tillgängliga när en server slutar fungera."
---

# Bitsocial och Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) är ett offentligt diskussionsnätverk med ämnesgrupper som kallas nyhetsgrupper. Två personer kan läsa samma tråd och svara varandra via olika nyhetsservrar. Även i en Bitsocial-app som [Seedit](/apps/seedit/) kan läsare hämta kopior av en tråd från olika noder.

Skillnaden märks när någon svarar. I en omodererad nyhetsgrupp kan flera servrar ta emot nya inlägg oberoende av varandra. I Bitsocial skickas varje svar till gruppens egen nod för godkännande.

## Så fungerar Usenet

- **Nyhetsgrupper.** En läsare ansluter till en nyhetsserver och ser de grupper som servern erbjuder. Nyhetsläsare och servrar använder [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) för att utbyta inlägg, som kallas artiklar.
- **Trådar.** Varje artikel har ett unikt `Message-ID`. I [rubrikfältet `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) i ett svar listas tidigare artiklars ID:n så att nyhetsläsare kan återskapa samtalet.
- **Distribution.** Servrarna [vidarebefordrar artiklar](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) till andra servrar som är intresserade av grupperna. En server kan ta emot samma artikel på flera vägar och använda dess ID för att sålla bort dubbletter.
- **Moderering.** I en modererad grupp skickas artiklar till en [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) för godkännande innan de sprids. Servrar kan också filtrera artiklar lokalt, även i omodererade grupper.

## Skillnader

### Starta en grupp

Säg att du vill starta en grupp om att reparera gamla radioapparater. Du kan lägga till den på din egen nyhetsserver. Ett [kontrollmeddelande av typen `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) ber andra servrar att också skapa gruppen. Varje operatör [avgör om begäran ska följas](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Läsare vars server inte erbjuder gruppen behöver ett annat sätt att nå den.

I Bitsocial skapar du ett [nyckelpar för gruppen](/identity-and-ownership/), startar gruppens nod och delar gruppens adress. Läsare kan öppna gruppen direkt även om ingen app har med den i en [katalog](/directories/).

### Vem kan stoppa spam?

![Omodererad grupp — A visar annonsen, B döljer annonsen. Bitsocial — Nod avvisar annons, Ingen annons för A, Ingen annons för B.](/img/diagrams/usenet.svg)

Om en Usenet-server filtrerar bort en annons för en radiobutik kan läsare på en annan server fortfarande se den. I en modererad grupp kan moderatorn avvisa annonsen innan den sprids.

En Bitsocial-grupp kan köra en [kontroll](/custom-challenges/) för varje svar, till exempel en captcha för den som skriver för första gången. Om noden avvisar svaret blir det aldrig en del av gruppens tråd. [Moderatorer](/local-moderation/) kan också ta bort inlägg i efterhand.

### När en server går offline

Om din Usenet-leverantör lägger ner kan du fortsätta skriva via en annan server som erbjuder gruppen och tillåter inlägg. Det kan finnas luckor i gamla trådar. Servrar kan ha olika [lagringstider](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) för samma grupp.

Om en Bitsocial-grupps nod går offline går det bara att läsa i hela gruppen. Andra noder kan [fortsätta dela den senaste versionen](/content-persistence/) så länge dess signerade post är giltig. Ägaren kan starta om noden på en annan dator med samma nyckel och samma data.

## Jämförelse

| Fråga                   | Usenet                                                              | Bitsocial                                                      |
| ----------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------- |
| Kategori                | Offentliga nyhetsgrupper på sammankopplade nyhetsservrar            | Peer-to-peer-nätverk för grupper                               |
| Gruppens identitet      | Ett gemensamt namn på servrarna                                     | Ett nyckelpar för gruppen                                      |
| Hur hittar man grupper? | Grupper som läsarens server erbjuder                                | Direkta adresser och kataloger i appar                         |
| Var inlägg lagras       | Kopior på deltagande servrar                                        | På gruppens nod och de noder som delar innehållet              |
| Vem godkänner svar?     | Servrar som tillåter inlägg, efter godkännande i modererade grupper | Gruppens nod                                                   |
| Spamskydd               | Serverfilter och valfri gruppmoderering                             | Varje grupp väljer sina egna kontroller                        |
| Avbrott                 | Läsare kan byta till en annan server som erbjuder gruppen           | Nya inlägg får vänta på gruppens nod                           |
| Viktigaste avvägningen  | Flera sätt att publicera, men servrar kan visa olika historik       | Gemensamma publiceringsregler, men en viss nod måste gå att nå |
