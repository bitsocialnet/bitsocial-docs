---
title: "Bitsocial og Freenet"
description: "En sammenligning af Freenet og chatappen River med Bitsocial om hosting, moderation, privatliv og hvem der kan godkende beskeder, når den, der oprettede rummet, er offline."
---

# Bitsocial og Freenet

[Freenet](https://freenet.org/) er et peer-to-peer-netværk til at køre apps. I gruppechatappen [River](https://github.com/freenet/river) har hvert rum en ejer, medlemmer og regler. Freenets noder gemmer rummet og tjekker nye beskeder, så medlemmerne kan fortsætte samtalen, når den, der oprettede rummet, er offline. I Bitsocial kan mange noder også dele et fællesskabs indlæg, men kun fællesskabets egen node kan godkende et nyt. **Bitsocial har valgt denne løsning, så hvert fællesskab kan bruge enhver spamkontrol, det kan programmere.**

![River-noder tjekker beskeder, mens ejeren er offline. På Bitsocial udfører noden fællesskabets egne kontroller. Stopper den, kan man ikke skrive nye indlæg, men andre noder kan stadig dele kopier.](/img/diagrams/freenet.svg)

To projekter har brugt navnet Freenet. Denne side handler om det netværk, der oprindeligt hed Locutus og tog navnet Freenet i 2023. Det ældre netværk til anonym udgivelse fortsætter som [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Sådan fungerer Freenet

- **Kontrakter.** En app definerer sine data og reglerne for at ændre dem i et lille WebAssembly-program kaldet en kontrakt. Noder, der gemmer kopier, kører samme kode for at kontrollere og flette opdateringer. Freenet har ingen blockchain, og en ændring i ét rum kræver ikke accept fra resten af netværket. Se [Sådan fungerer River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Rum.** Hvert River-rum har sin egen kontrakt. Den indeholder ejerens signerede indstillinger, medlemslisten, udelukkelser og et begrænset antal af de seneste beskeder. [Beskedkontrollerne](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verificerer hver besked med skribentens nøgle. En bruger har en særskilt identitet i hvert rum.
- **Optagelse.** Medlemmer kan invitere andre. Ejere af offentlige rum kan også aktivere [åben optagelse](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Nye brugere kan så indsende et arbejdsbevis (proof of work) for at blive optaget foreløbigt. Rummet gemmer kun et begrænset antal foreløbigt optagne skribenter og beskeder fra disse skribenter.
- **Moderation.** Invitationerne danner et træ med ejeren øverst. Hvis et medlem inviterer en ven, der derefter inviterer to andre, kan det første medlem udelukke hvem som helst af de tre. River kalder det [moderation via invitationstræet](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Forskelle

### Hvad sker der, når værten går offline?

Forestil dig, at den, der har oprettet et rum, slukker sin bærbare computer i weekenden. Et eksisterende medlem af River-rummet kan stadig sende en besked. Så længe noderne har rummet, kan de selv kontrollere medlemmets signatur og håndhæve rummets regler. Det kræver stadig ejerens signatur at ændre en indstilling, der er forbeholdt ejeren.

I Bitsocial kan ejeren også lade computeren være slukket, hvis fællesskabets node kører et andet sted. Hvis selve noden stopper, kan man kun læse i fællesskabet. Andre noder kan fortsat dele den senest udgivne version, så længe den signerede datapost er gyldig. De kan hverken forny posten eller godkende svar. Se [Hvor indlæg gemmes, og hvor længe de er tilgængelige](/content-persistence/).

### Hvem kan ændre reglerne for udgivelse?

Ejeren af et River-rum kan ændre de indstillinger, som kontrakten giver adgang til, for eksempel hvor mange af de seneste beskeder der skal gemmes. At tilføje en ny måde at optage medlemmer på er en større ændring. Alle noder, der validerer rummet, skal kunne kontrollere de samme beviser, så kontrakten skal angive, hvordan de verificeres.

Den, der driver et Bitsocial-fællesskab, kan ændre [kontrollen](/custom-challenges/) på fællesskabets node. For eksempel kan [SpamBlocker](../anti-spam/spamblocker.md) lade et svar gå igennem uden at afbryde samtalen og bede en person, der gentagne gange deler det samme link, om at løse en CAPTCHA. Tjenesten kan ændre sin måde at opdage spam på, uden at alle noder skal lære at beregne risikoscoren.

**Hvorfor sættes nye indlæg på pause, når noden går offline?** En anden node kan bekræfte signaturen på gårsdagens indlæg. Den kan ikke afgøre, om dagens svar består en privat spamkontrol. En Freenet-app kunne kræve en signeret godkendelse fra en tjeneste, men så skulle den tjeneste også være online ved hver ny godkendelse.

Sådan kan fællesskaber på Bitsocial følge med Web2, når spammere skifter taktik. Hver enkelt operatør kan forbedre kontrollerne og gøre det lettere for almindelige brugere at skrive uden at opdatere protokollen.

### Hvem bestemmer, hvilke svar der vises på din profil?

I River kan noderne tjekke, om et medlems besked følger rummets regler. På Bitsocial kan selv en enkelt persons profil være et fællesskab. Ifølge udkastet til [BSIP-14](https://bsips.bitsocial.net/bsip-14/) vælger du selv, hvilke kontroller der skal udføres, hvis du åbner for svar på din profil. Din profilnode kan tage imod svar, selvom din telefon er slukket. Går noden offline, kan ingen tilføje et svar.

### Medlemskab og privatliv

Alle med adressen på et offentligt River-rum kan læse med. Man skal være optaget for at skrive. I private rum krypterer River beskeder, rummets navn og medlemmernes kaldenavne. De noder, der gemmer rummet, kan stadig se antallet af medlemmer, hvem der inviterede hvem, og omtrent hvornår beskederne blev sendt. Se [Rivers model for beskyttelse af privatlivet](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocial-fællesskaber er offentlige. En læser kan abonnere i en app uden at komme på en medlemsliste, og en skribent kan forsøge at udgive et indlæg med det samme. Selv hvis kun skribenter på en godkendelsesliste må skrive, kan alle læse fællesskabets godkendte indlæg. Ejeren tildeler [moderatorroller](/local-moderation/) uafhængigt af, hvem der har inviteret nogen ind i fællesskabet.

### Browser

Rivers webgrænseflade kan oprette forbindelse til en [lokal Freenet-node](https://freenet.org/quickstart/). Med [onlinedemoen](https://freenet.org/try/) slipper man for at installere noget, fordi den bruger en node, som Freenet-holdet driver. I det tilfælde er operatøren også vært for brugerens session.

En Bitsocial-app kan køre noden i en almindelig browserfane. Den kan hente indlæg fra andre noder og udgive direkte i fællesskabet via pubsub. Se [Peer-to-peer i browseren](/browser-p2p/).

## Sammenligning

| Spørgsmål                    | Freenet og River                                                                      | Bitsocial                                                                    |
| ---------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Kategori                     | Peer-to-peer-platform til apps med en gruppechatapp                                   | Peer-to-peer-netværk for fællesskaber                                        |
| Identitet                    | En særskilt medlemsnøgle til hvert River-rum                                          | Brugernes nøglepar kan bruges i flere fællesskaber                           |
| Hvor indlæg gemmes           | De seneste beskeder ligger i de rumdata, som Freenets noder replikerer                | På fællesskabets node og de noder, der deler indholdet                       |
| Hvem godkender opdateringer? | Noder, der kører rummets kontrakt                                                     | Fællesskabets node                                                           |
| Opretteren offline           | Medlemmer kan fortsætte med at chatte, så længe noder er værter for rummet            | Udgivelse fortsætter, hvis fællesskabets node forbliver online               |
| Spambekæmpelse               | Invitationer eller proof of work og begrænsninger for foreløbigt optagne medlemmer    | Hvert fællesskab vælger sine egne kontroller                                 |
| Moderation                   | Medlemmer kan udelukke alle i deres egen gren af invitationstræet                     | Ejerne tildeler moderatorroller                                              |
| Privatliv                    | Offentlige rum og krypterede private rum                                              | Offentlige fællesskaber                                                      |
| Browser                      | Webgrænseflade forbundet til en lokal node eller en node, som andre driver            | Peer-to-peer-node i en browserfane                                           |
| Vigtigste afvejning          | Rummet kræver ingen særskilt vært, men noderne skal kunne kontrollere de samme regler | Tilpassede kontroller af hvert indlæg, men fællesskabets node skal kunne nås |
