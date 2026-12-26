---
title: Aangepaste antispamuitdagingen
description: "Hoe Bitsocial-community’s hun spamcontroles steeds verder kunnen verbeteren en het tegelijk makkelijker maken om berichten te plaatsen."
---

# Aangepaste antispamuitdagingen

Je tikt op **Plaatsen** en je reactie komt erdoor. Misschien ben je net door een spamcontrole gekomen zonder een CAPTCHA te zien.

Een **uitdaging** is de controle die een community uitvoert voordat ze een bericht, reactie of stem accepteert. **Elke community kan elke controle uitvoeren die ze kan programmeren.** Het knooppunt kan de leeftijd van een account, de reputatie, het IP-adres of een toelatingslijst controleren. Het kan vragen om een uitnodigingscode, verificatie per sms, een kleine betaling of bewijs dat je een token bezit. Het kan ook controles combineren.

## Hoe SpamBlocker je een stap kan besparen

Stel dat je inlogt om je eerste reactie te plaatsen in een community die [SpamBlocker](./anti-spam/spamblocker.md) gebruikt. Een paar minuten later reageer je weer. SpamBlocker controleert je nieuwe reactie en kan je eerdere aanmelding laten meetellen. Als dat voldoende is, kun je verder praten zonder dat je nog iets hoeft te doen.

![SpamBlocker controleert beide reacties. Voor de eerste log je in en de volgende komt er zonder extra stappen door.](/img/diagrams/spamblocker-replies.svg)

De community kiest wanneer ze om verificatie vraagt. Een bericht met een laag risico kan automatisch worden goedgekeurd. Wie kort na elkaar dezelfde link plaatst, moet misschien een CAPTCHA oplossen of inloggen. De community kan vermoedelijke spam direct weigeren. Ook bij een lage risicoscore kunnen de regels voor bepaalde verbindingen inloggen verplicht maken.

## Wie kan er op je berichten reageren?

Volgens het voorstel [BSIP-14](https://bsips.bitsocial.net/bsip-14/) is je profiel een community waarin alleen jij een discussie kunt starten. Standaard kunnen anderen daar niet reageren. Als je reacties toestaat, **kies je zelf hoe je profiel ze controleert**.

Seedit maakt momenteel profielen waarop alleen de eigenaar kan publiceren. Stel je twee mensen voor die een app gebruiken waarin je op profielen kunt reageren. Maya gebruikt SpamBlocker zodat vaste deelnemers kunnen reageren zonder opnieuw in te loggen. Leo accepteert alleen reacties van mensen op zijn lijst met toegestane gebruikers. Ze kunnen allebei hun eigen regels veranderen zonder dat dit gevolgen heeft voor de ander.

Deze regels gelden voor de discussie op je profiel. Als je daar een kopie van een forumbericht deelt, blijven voor de oorspronkelijke discussie de regels van het forum gelden.

## Waarom het knooppunt van de community online moet zijn

Peers kunnen kopieën van goedgekeurde berichten delen. Alleen het knooppunt van de community kan een nieuw bericht accepteren. Gaat het offline, dan **kun je tijdelijk niets plaatsen**. Een peer met een kopie van het gesprek mag de controle niet overslaan of vervangen door een eigen controle.

Zo kan de beheerder privégegevens gebruiken, zoals een overzicht van recente pogingen, zonder die met alle peers te delen. Elke community bepaalt welke diensten ze vertrouwt en wat ze van haar auteurs vraagt.

![Zelfde auteur — Groep A → Los captcha op, Groep B → Voer code in](/img/diagrams/custom-challenges.svg)

## Web2 bijhouden

Als spammers van tactiek veranderen, kan een Web2-site zijn detectiemethoden aanpassen. Een Bitsocial-community heeft dezelfde vrijheid. Ze kan gaan letten op herhaalde links en alleen de auteurs van verdachte berichten vragen een CAPTCHA op te lossen. Vaste deelnemers kunnen dan meteen verder praten.

Het [protocol](./layman-protocol-explanation.md) bepaalt hoe de app en de community een uitdaging en het antwoord uitwisselen. De app kiest hoe ze de uitdaging toont. De beheerder kan de code die bepaalt **wanneer verificatie nodig is** blijven verbeteren, zonder te wachten op een protocolupdate of andere community’s te vragen dezelfde regels in te voeren.
