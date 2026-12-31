---
title: Drejtoritë
description: Si u lejojnë aplikacionet Bitsocial komuniteteve të konkurrojnë për një emër teme, në vend që ai t'i mbetet kujt e pretendoi i pari.
---

# Drejtoritë

Në Reddit, një emër si `r/opensource` mund t'i përkasë vetëm një komuniteti, dhe kushdo që e kontrollon e mban. Nëse moderatorët marrin vendime që nuk u pëlqejnë përdoruesve, alternativa e vetme është të nisësh `r/opensource2`. Komuniteti i ri nis me zero abonentë, edhe pse shumica e njerëzve që ishin abonuar te `r/opensource` interesoheshin për burimin e hapur, jo për atë ekip të caktuar moderimi.

Aplikacionet Bitsocial e shmangin këtë me **drejtori**. Një drejtori është një emër teme, si `opensource`, për të cilin konkurrojnë komunitetet. Rruga e shkurtër për atë emër hap komunitetin që aktualisht renditet i pari, kështu që një komunitet më i mirë mund ta marrë emrin pa lejen e askujt.

## Si funksionon

1. **Një kod drejtorie është një emër teme.** Seedit përdor rrugë si `/s/funny`. 5chan përdor shtigje imageboard-i si `/g/`.
2. **Komunitetet konkurrojnë si kandidatë.** Çdo drejtori ka një listë komunitetesh kandidate, secili me adresën e vet të saktë, si `funny-posting.bso`.
3. **Kandidati me renditjen më të lartë fiton rrugën.** Hapja e `/s/funny` shfaq fituesin aktual.
4. **Humbja nuk fshin asgjë.** Një komunitet që nuk është fitues ruan adresën, postimet dhe abonentët e vet, dhe kushdo mund ta hapë ende drejtpërdrejt.

## Emri është derë hyrëse, jo identitet

Një kod drejtorie është vetëm një rrugë zbulimi. Çdo gjë e qëndrueshme tregon drejt një komuniteti të saktë:

![/s/funny — Para A, Pas B. Abonimi ekzistues — A.](/img/diagrams/directory-switch.svg)

- Abonimi nga `/s/funny` të abonon te adresa e saktë e fituesit aktual. Vetë kodi i drejtorisë nuk ruhet kurrë si abonim.
- Lidhjet e postimeve përdorin gjithmonë adresën e saktë të komunitetit, kështu që një lidhje e vjetër nuk mund të fillojë të tregojë drejt një komuniteti tjetër pasi ndryshon fituesi.
- Kur ndryshon fituesi, Seedit i lë të paprekura abonimet ekzistuese dhe e pyet çdo abonent nëse do të kalojë te fituesi i ri, t'i mbajë të dy, apo të mbajë komunitetin aktual. Kalimi automatik është një cilësim për çdo drejtori që duhet aktivizuar vetë, dhe një kalim automatik shfaq një njoftim me mundësi zhbërjeje. Këto oferta ndjekin renditjen e publikuar që përshkruhet më poshtë, jo votat.

Pra, një komunitet konkurrues nuk ia merr askujt abonimet. Ai fiton emrin: vizitorët e rinj mbërrijnë te ai. Ata që preferonin komunitetin e vjetër e mbajnë atë.

## Pse jo emra sipas radhës së ardhjes

- **Pa zënie emrash për spekulim.** Të mbash një emër të mirë nuk mjafton. Një komunitet duhet të mbetet kandidati më i mirë për të.
- **Asnjë administrator nuk cakton emra.** Ndarja nga një administrator do të rikrijonte të drejtën qendrore të vetos që Bitsocial është ndërtuar ta heqë.
- **Konkurrentët ruajnë një rrugë drejt publikut.** Një komunitet rival synon të njëjtin emër në vend që të nisë nga e para me një emër më të keq.
- **Klientët bien dakord për fituesin.** Seedit zbaton kudo të njëjtat rregulla, kështu që klientët që kanë numëruar të njëjtat vota shfaqin të njëjtin fitues. Ata mund të ndryshojnë për pak kohë ndërsa përhapen votat e reja. Seedit nuk vendos një kandidat tjetër në vend të fituesit vetëm pse fituesi është përkohësisht i paarritshëm në lidhjen e një përdoruesi. Një aplikacion që nuk i numëron votat përdor renditjen e publikuar.

## Si zgjidhen fituesit sot

Kandidatët publikohen si skedarë JSON në depon [bitsocialnet/lists](https://github.com/bitsocialnet/lists), një skedar për çdo drejtori, dhe një komunitet hyn në një drejtori përmes një pull request-i te skedari i saj. Pastaj votat vendosin fituesin. Derisa dikush të votojë në një drejtori, vendos renditja e publikuar në skedarin e saj.

- **5chan** zhvillon një garë votimi për çdo drejtori me [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting). Klientët shkëmbejnë fletëvotime të nënshkruara përmes libp2p gossipsub dhe e llogarisin vetë numërimin, pa asnjë server që numëron votat. Për të votuar duhet të kesh një 5chan Pass, një token të patransferueshëm, dhe çdo mbajtës ka një votë. Votimi për një bord që ende nuk është në listë e nominon atë. Garat zhvillohen në rrjetin kryesor të Ethereum. Bordi me më shumë vota e fiton drejtorinë, për sa kohë është në linjë dhe i plotëson kërkesat e drejtorisë.
- **Seedit** i rendit kandidatët e një drejtorie sipas pikëve, pastaj sipas kohës kur u shtuan, pastaj sipas adresës. Çdo skedar drejtorie ka një numër rishikimi, dhe çdo ndryshim në kandidatët ose në fitues publikon një rishikim të ri. Kjo renditje e publikuar e vendos rrugën e shkurtër vetëm derisa dikush të votojë në drejtori. Pas kësaj fiton komuniteti me më shumë vota. Abonimet e parazgjedhura dhe ofertat për të ndërruar komunitet ndjekin gjithmonë renditjen e publikuar. Votimi funksionon si në 5chan, por kërkon Seedit Gold, edhe ky një token i patransferueshëm.

Për të numëruar vota, një aplikacion duhet të ekzekutojë nyjën e vet peer-to-peer. Një aplikacion që lidhet në vend të kësaj me një nyjë të veçantë, siç bëjnë aplikacionet desktop si parazgjedhje, përdor renditjen e publikuar.

## Protokoll apo aplikacion?

Drejtoritë nuk janë pjesë e PKC, shtresës peer-to-peer që ruan dhe transmeton komunitetet. Ato janë një konventë që klientët e zbatojnë mbi të, krahas listave të paracaktuara dhe kërkimit; shih [Zbulimi i përmbajtjes](./content-discovery.md). Një klient mund të lexojë të njëjtët skedarë drejtorish, të publikojë të vetët, ose t'i anashkalojë fare drejtoritë, dhe përdoruesit mund ta hapin ende çdo komunitet me adresën e tij.
