---
title: 5chan
description: Un imageboard descentralizat și fără server, construit pe protocolul Bitsocial, unde oricine poate crea și deține board-uri.
sidebar_position: 1
---

# 5chan

5chan este un imageboard fără server, fără administrator și complet descentralizat, care rulează pe protocolul Bitsocial. Păstrează structura familiară de directoare a imageboard-urilor, introducând în același timp proprietatea descentralizată — oricine poate crea un board, iar mai multe board-uri pot concura pentru același slot de director printr-un mecanism de vot.

## Descărcări

| Platformă | Link                                                                                |
| --------- | ----------------------------------------------------------------------------------- |
| Web       | [5chan.app](https://5chan.app)                                                      |
| Web (ENS) | `5chan.eth` prin [Freedom Browser](https://freedom.baby/), Brave sau IPFS Companion |
| Desktop   | Disponibil pentru Mac, Windows și Linux                                             |
| Mobil     | Disponibil pentru Android                                                           |

## Capturi de ecran

**Catalog** — Explorează panoul Animale și natură prin miniaturi. Fiecare imagine deschide o discuție.

[![Miniaturi de pe panoul de animale 5chan](/img/apps/5chan-catalog.png)](pathname:///img/apps/5chan-catalog.png)

**Discuție** — Urmărește postarea inițială și răspunsurile într-o discuție despre fotografie.

[![Discuție despre fotografie pe 5chan](/img/apps/5chan-thread.png)](pathname:///img/apps/5chan-thread.png)

## Cum funcționează board-urile

5chan organizează conținutul în board-uri, folosind o structură clasică de directoare (de exemplu, `/b/`, `/g/`). Spre deosebire de imageboard-urile tradiționale, unde un administrator central controlează fiecare board, 5chan permite oricărui utilizator să creeze și să dețină în întregime propriul board. Când mai multe board-uri vizează același slot de director, concurează pentru acea poziție; vezi [Directoare](/directories/).

### Crearea unui board

Pentru a crea un board nou, trebuie să rulezi `bitsocial-cli` ca nod peer-to-peer. Astfel, board-ul tău este găzduit în mod descentralizat, fără să depindă de vreun server central.

[Cerințe hardware pentru găzduirea unei comunități](/hardware-requirements/)

### Atribuirea directoarelor

Board-urile candidate ale fiecărui director sunt listate într-un fișier `5chan-directories/5chan-<code>-directory.json` din depozitul [bitsocialnet/lists](https://github.com/bitsocialnet/lists), iar un board intră într-un director printr-un pull request către acel fișier. 5chan organizează și câte un vot pentru fiecare director cu [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting): fiecare deținător al unui 5chan Pass are un vot, iar votul pentru un board care nu este pe listă îl nominalizează. Voturile rulează pe rețeaua principală Ethereum. Board-ul cu cele mai multe voturi câștigă directorul, cu condiția să fie online și să îndeplinească cerințele directorului. Până când votează cineva într-un director, decide ordinea publicată în fișierul acestuia.

## Funcționare internă

În spate, 5chan folosește stratul de client comun al protocolului Bitsocial pentru interacțiunile sale de rețea.
Aplicația web de la 5chan.app rulează implicit un nod Helia în browser, așa că o filă obișnuită se alătură
rețelei ca peer: încarcă board-uri de la alți peers și publică prin pubsub, fără niciun gateway IPFS
centralizat pe traseul conținutului. Vezi [Peer-to-peer în browser](/browser-p2p/) pentru ce presupune
asta și ce nu poate face încă un nod din browser.

## Legături

- **GitHub**: [github.com/bitsocialnet/5chan](https://github.com/bitsocialnet/5chan)
- **Telegram**: [t.me/fivechandev](https://t.me/fivechandev)
- **Licență**: GPL-2.0-only
