---
title: Brugerdefinerede anti-spam udfordringer
description: Hvorfor Bitsocial lader hvert fællesskab definere sin egen anti-spam-politik.
---

# Brugerdefinerede anti-spam udfordringer

Bitsocial antager ikke ét universelt spamforsvar. Hvert fællesskab kan bestemme, hvad et gyldigt indlæg eller et gyldigt svar kræver, og den udfordring kan være lige så let eller meningsfuld, som operatøren ønsker.

For det fulde almindelige engelske flow fra fællesskabsadresser til udfordringsbaserede opslag, læs [En komplet lægmandsforklaring af Bitsocial-protokollen](./layman-protocol-explanation.md).

## Hvilken udfordring kan være

- En captcha
- En konto-alder eller omdømmekontrol
- SMS-bekræftelse
- En lille betaling
- Et token eller NFT-krav
- IP-baserede regler
- En tilladelsesliste
- Enhver anden politik, der kan udtrykkes i kode

![Samme forfatter — Fællesskab A → Løs en captcha, Fællesskab B → Indtast kode](/img/diagrams/custom-challenges.svg)

## Hvorfor dette betyder noget

Spamresistens forbliver lokal for fællesskabet i stedet for at blive outsourcet til en protokoldækkende moderationsmyndighed. Noden, der er vært for fællesskabet, kan kommunikere udfordringen peer-to-peer, hvilket betyder, at fællesskaber kan tilpasse deres forsvar uden at tvinge hele netværket ind i én politik.

## Hvad dette ændrer

På en centraliseret platform bliver anti-spam-politik som regel produktpolitik. Når det sker, beslutter én virksomhed, hvad der tæller som en gyldig konto, et gyldigt indlæg eller acceptabel rækkevidde.

Bitsocial bryder denne kobling:

- protokollen forbliver neutral
- samfundet vælger udfordringen
- apps bestemmer, hvordan den udfordring skal præsenteres eller abstraheres

Dette passer bedre til et netværk, der er beregnet til at være vært for mange slags sociale produkter i stedet for én global standard.
