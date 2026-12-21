---
title: "Bitsocial og Usenet"
description: "En sammenligning af Usenets nyhedsgrupper med Bitsocials fællesskaber om at oprette en gruppe, moderere svar og holde diskussioner online, når en server går ned."
---

# Bitsocial og Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) er et offentligt debatnetværk opdelt i emnegrupper, der kaldes nyhedsgrupper. To personer kan læse den samme tråd og svare hinanden via forskellige nyhedsservere. I en Bitsocial-app som [Seedit](/apps/seedit/) kan læsere også hente kopier af en tråd fra forskellige noder.

Forskellen viser sig, når nogen svarer. I en nyhedsgruppe uden moderation kan flere servere acceptere nye indlæg uafhængigt af hinanden. I Bitsocial sendes hvert svar til fællesskabets egen node til godkendelse.

## Sådan fungerer Usenet

- **Nyhedsgrupper.** En læser opretter forbindelse til en nyhedsserver og ser de grupper, serveren tilbyder. Nyhedslæsere og servere bruger [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) til at udveksle indlæg, som kaldes artikler.
- **Tråde.** Hver artikel har et unikt `Message-ID`. I et svar indeholder [headerfeltet `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) en liste over tidligere artiklers id’er, så nyhedslæserne kan genskabe samtalen.
- **Distribution.** Servere [videresender artikler](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) til andre servere, der er interesserede i de pågældende grupper. En server kan modtage den samme artikel ad flere veje og bruge dens id til at frasortere dubletter.
- **Moderation.** I en modereret gruppe sendes indlæg til en [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) til godkendelse, inden de deles. Serverne kan også filtrere artikler lokalt, selv i grupper uden moderation.

## Forskelle

### Oprettelse af en gruppe

Forestil dig, at du vil oprette en gruppe om reparation af gamle radioer. Du kan tilføje den på din egen nyhedsserver. En [kontrolmeddelelse af typen `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) beder andre servere om også at oprette gruppen. Hver operatør [afgør, om anmodningen skal imødekommes](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Læsere, hvis server ikke tilbyder gruppen, må finde en anden vej til den.

I Bitsocial opretter du et [nøglepar til fællesskabet](/identity-and-ownership/), starter fællesskabets node og deler fællesskabets adresse. Læserne kan åbne fællesskabet direkte, selv om ingen app viser det i et [katalog](/directories/).

### Hvem kan stoppe spam?

![Umodereret gruppe — A viser reklamen, B skjuler reklamen. Bitsocial — Node afviser reklame, Ingen reklame til A, Ingen reklame til B.](/img/diagrams/usenet.svg)

Hvis en Usenet-server filtrerer en annonce for en radioforretning fra, kan læsere på en anden server stadig se den. I en modereret gruppe kan moderatoren afvise annoncen, før den bliver spredt.

Et Bitsocial-fællesskab kan køre en [kontrol](/custom-challenges/) på hvert svar, for eksempel en captcha for dem, der skriver for første gang. Hvis noden afviser svaret, bliver det aldrig en del af fællesskabets tråd. [Moderatorer](/local-moderation/) kan også fjerne indlæg senere.

### Når en server går offline

Hvis din Usenet-udbyder lukker, kan du fortsætte med at skrive via en anden server, der tilbyder gruppen og tillader indlæg. Der kan være huller i gamle tråde. Servere kan vælge forskellige [opbevaringsperioder](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) for den samme gruppe.

Hvis et Bitsocial-fællesskabs node går offline, er der kun læseadgang til hele fællesskabet. Andre noder kan [fortsætte med at dele den seneste version](/content-persistence/), så længe den signerede datapost er gyldig. Ejeren kan genstarte noden på en anden maskine med samme nøgle og de samme data.

## Sammenligning

| Spørgsmål                   | Usenet                                                                         | Bitsocial                                                   |
| --------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| Kategori                    | Offentlige nyhedsgrupper på sammenkoblede nyhedsservere                        | Peer-to-peer-netværk for fællesskaber                       |
| Gruppens identitet          | Et fælles navn på tværs af servere                                             | Et nøglepar til fællesskabet                                |
| Hvordan finder man grupper? | Grupper, som læserens server tilbyder                                          | Direkte adresser og kataloger i apps                        |
| Hvor indlæg gemmes          | Kopier på de deltagende servere                                                | På fællesskabets node og de noder, der deler indholdet      |
| Hvem godkender svar?        | Servere, der tillader indlæg, med forudgående godkendelse i modererede grupper | Fællesskabets node                                          |
| Spambekæmpelse              | Serverfiltre og valgfri moderation af gruppen                                  | Hvert fællesskab vælger sine egne kontroller                |
| Driftsstop                  | Læserne kan skifte til en anden server, der tilbyder gruppen                   | Nye indlæg må vente på fællesskabets node                   |
| Vigtigste afvejning         | Flere måder at udgive på, men serverne kan vise forskellig historik            | Fælles udgivelsesregler, men en bestemt node skal kunne nås |
