---
title: Moderare locală, nu interdicții globale
description: Ce înseamnă Bitsocial când spune că moderarea rămâne locală.
---

# Moderare locală, nu interdicții globale

Bitsocial nu este fără moderare. Este moderare fără un super-administrator la nivel de protocol.

Proprietarii comunităților încă stabilesc reguli pentru propriile spații. Aplicațiile încă decid ce indexează, clasifică sau evidențiază. Ceea ce Bitsocial nu include este o autoritate globală care poate confisca o comunitate sau poate șterge o identitate din rețea însăși.

Pentru o prezentare mai amplă în limba engleză a proprietății comunității, publicării, provocărilor și semnăturilor moderatorilor, citiți [O explicație completă a protocolului Bitsocial](./layman-protocol-explanation.md).

## Cum funcționează moderarea

- Un proprietar de comunitate poate modera acea comunitate
- O aplicație poate alege ceea ce indexează sau afișează
- Un utilizator se poate muta în altă comunitate sau altă aplicație

Dacă o aplicație vă filtrează, o altă aplicație poate alege în continuare să vă arate. Dacă o comunitate vă respinge, o altă comunitate vă poate accepta sau vă puteți crea propria comunitate.

![O postare publicată — Aplicația A → Postare filtrată, Aplicația B → Postare vizibilă](/img/diagrams/local-moderation.svg)

## Roluri și permisiuni în comunitate

Valorile `owner`, `admin` și `moderator` din `community.roles` acordă permisiuni reale într-o singură comunitate. În pkc-js 0.0.101 nodul comunității verifică astfel publicațiile semnate primite prin pubsub.

| Acțiune                                                                                                          | Moderator | Administrator | Proprietar |
| ---------------------------------------------------------------------------------------------------------------- | --------- | ------------- | ---------- |
| Moderarea conținutului, inclusiv ștergerea postărilor, blocarea discuțiilor și aprobarea postărilor în așteptare | Da        | Da            | Da         |
| Modificarea proprietăților publice precum titlul, descrierea, regulile și funcțiile                              | Nu        | Da            | Da         |
| Modificarea `community.roles`                                                                                    | Nu        | Nu            | Da         |
| Editarea câmpului vechi `address`                                                                                | Nu        | Nu            | Da         |
| Modificarea setărilor private `community.settings`, inclusiv configurarea provocărilor                           | Nu        | Nu            | Nu         |

Moderarea folosește `createCommentModeration()`, iar modificările publice ale comunității folosesc `createCommunityEdit()`. Ambele sunt publicații semnate și trec prin schimbul de provocări cu comunitatea. Rolul nu scutește automat de provocări, dar operatorul nodului poate configura excepții pentru anumite roluri.

Verificarea rolului autentifică semnatarul publicației. Înregistrarea rolului poate folosi adresa autorului derivată din cheie sau un domeniu. Domeniul trebuie să corespundă numelui declarat de autor și să indice cheia semnăturii. Simpla declarare a unei adrese nu acordă permisiunile ei.

### Roluri publice și controlul găzduirii

Setările private `community.settings` se modifică prin `community.edit()` pe nodul gazdă, local sau prin acces RPC privilegiat. Aici intră configurarea efectivă a provocărilor. Înregistrarea publică `community.challenges` doar descrie provocările configurate. Nici măcar un cont cu rolul `owner` nu poate publica o modificare a setărilor private prin pubsub.

Rolul `owner` în sine nu oferă cheia privată a comunității sau acces la nodul gazdă. Pornirea, oprirea și ștergerea comunității găzduite țin tot de administrarea nodului. Dreptul operatorului de a edita local este separat de înregistrarea contului selectat în `community.roles`. Vezi [Identitatea și proprietatea comunității](./identity-and-ownership.md) pentru controlul cheilor.

Restricția la proprietar vizează câmpuri anume, nu orice modificare potențial distructivă. În 0.0.101 verificarea explicită acoperă `roles` și vechiul `address`, dar nu câmpul public mai nou `name`. Nu există garanția că doar proprietarul poate schimba toate proprietățile de identitate.

### Implementare și istoric

[Verificările permisiunilor în pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) și [testele de editare a comunității](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) definesc limitele. [Testele din decembrie 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) ale lui Rinse12 distingeau deja cele trei roluri, iar el a confirmat implementarea editării la distanță în [sesizarea nr. 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445).

## Ce evită Bitsocial

Bitsocial evită punctul de sufocare familiar al platformei în care o companie controlează:

- graficul social
- baza de date de moderare
- suprafata descoperirii
- spațiul de nume al contului

Acest punct central este ceea ce transformă o decizie privind politica de produs într-o interdicție la nivel de rețea.

## Compromisul practic

Moderarea locală nu înseamnă că fiecare aplicație va arăta identică. Înseamnă că consecințele moderării rămân acoperite:

- regulile comunității se aplică în interiorul acelei comunități
- regulile aplicației se aplică în interiorul acelei aplicații
- nici unul nu devine automat lege de protocol

Acesta este ceea ce încearcă să păstreze „fără interdicții globale”.
