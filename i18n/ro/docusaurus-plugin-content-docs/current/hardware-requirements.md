---
title: Cerințe hardware
description: "Resursele unui nod complet Bitsocial, de la un profil sau câteva forumuri pe Raspberry Pi până la o comunitate cu un milion de comentarii."
---

# Cerințe hardware

Un nod complet Bitsocial are două procese, serviciul [Kubo](https://github.com/ipfs/kubo) (IPFS) și procesul Node.js care rulează protocolul. Le pornesc atât [`bitsocial-cli`](/developer-tools/cli/), cât și aplicațiile desktop [5chan](/apps/5chan/) și [Seedit](/apps/seedit/), indiferent dacă nodul găzduiește un profil, câteva forumuri sau o comunitate mare.

Consumă mult mai puțin decât un nod IPFS obișnuit. Conținutul este doar text, fiecare nod păstrează numai comunitățile proprii și găsește alte noduri prin trackere HTTP în locul DHT din IPFS.

## Ghid rapid

| Ce găzduiește nodul                                                | RAM   | CPU                  | Stocare                                          | Exemple                                              |
| ------------------------------------------------------------------ | ----- | -------------------- | ------------------------------------------------ | ---------------------------------------------------- |
| Un [profil](#profiles-and-desktop-apps) sau câteva comunități mici | 2 GB  | 2 nuclee, 64 de biți | 16 GB, preferabil SSD                            | Raspberry Pi 4 sau 5 (minimum 2 GB), cel mai mic VPS |
| Zeci de forumuri sau o comunitate cu zeci de mii de comentarii     | 4 GB  | 4 nuclee             | SSD de 64 GB                                     | Raspberry Pi 5 (4 sau 8 GB) cu SSD, VPS mic          |
| O comunitate cu sute de mii până la un milion de comentarii        | 16 GB | minimum 4 nuclee     | SSD NVMe, circa 20 GB la un milion de comentarii | Desktop, mini PC sau VPS mediu                       |

[Aplicațiile desktop](#profiles-and-desktop-apps) rulează același nod, deci tabelul se aplică și comunităților lor. Sunt recomandări bazate pe măsurătorile de mai jos, cu o rezervă pentru sistemul de operare și pentru prima publicare după repornire, momentul cel mai solicitant. Nu sunt limite stricte.

## De ce consumă mai puțin decât un nod IPFS obișnuit

README-ul Kubo recomandă minimum 6 GB RAM și 2 nuclee CPU. Amino DHT consumă o mare parte pentru tabela de rutare și reanunțarea fiecărui bloc stocat în DHT (Kubo estimează circa 1 GiB RAM la 20 de milioane de elemente). Bitsocial nu folosește deloc DHT.

- **Trackere în loc de DHT.** Rutarea personalizată din Kubo trimite căutările și anunțurile de conținut exclusiv către trackere HTTP (șase implicit în `bitsocial-cli`). Înregistrările comunităților circulă prin pubsub. Nu există tabelă de rutare DHT sau reanunțare periodică în DHT. Trackerele păstrează anunțurile 24 de ore, așa că nodul reanunță conținutul oferit. Vezi [protocolul peer-to-peer](/peer-to-peer-protocol/).
- **Doar text.** O postare este text semnat de cel mult 40 KB. Imaginile și filmele sunt linkuri externe, deci nodul nu stochează sau distribuie fișiere media.
- **Doar comunitățile proprii.** Nodul păstrează comunitățile găzduite, nu întreaga rețea. Durata păstrării postărilor depinde de [politica fiecărei comunități](/content-persistence/).
- **Curățare.** Fiecare actualizare rescrie paginile comunității. O dată pe oră `bitsocial-cli` pornește curățarea Kubo pentru a elimina paginile vechi.

## Rezultate măsurate

Recomandările provin de la nodul principal al echipei Bitsocial și din testul unui forum mare din [pkc-js](https://github.com/pkcprotocol/pkc-js), biblioteca de protocol folosită de fiecare nod. Raspberry Pi nu a fost încă testat direct. Estimările se bazează pe consumul de memorie și disc.

| Nod                                                             | Memorie Node.js                        | Memorie Kubo | Disc                                                            |
| --------------------------------------------------------------- | -------------------------------------- | ------------ | --------------------------------------------------------------- |
| Principal, 75 de comunități, la trei zile după repornire        | circa 630 MB plus circa 115 MB în swap | circa 205 MB | nemăsurat                                                       |
| Test, 2.000 de discuții, 62.298 de comentarii, prima publicare  | maxim 1,66 GB                          | maxim 210 MB | nemăsurat                                                       |
| Test, 33.000 de discuții, 1.020.719 comentarii, prima publicare | maxim 6,4 GB                           | maxim 914 MB | SQLite 1,9 GB, depozit Kubo până la 15,5 GB înainte de curățare |

![La prima publicare cu 62.298 și 1.020.719 comentarii, maximul a crescut de la 1,66 la 6,4 GB pentru Node.js și de la 210 la 914 MB pentru Kubo.](/img/diagrams/hardware-requirements.svg)

În octombrie 2026, cu Kubo 0.43.1 și Node.js 22, la 62.298 de comentarii primul ciclu de publicare a durat 19,7 secunde, iar următorul 3,7 secunde. La un milion au durat 18,9 minute și circa 5 minute. La pornire nodul readaugă fiecare comentariu stocat în Kubo și reconstruiește toate paginile, deci primul ciclu consumă cel mai mult, apoi consumul de memorie scade.

## CPU

Două nuclee pe 64 de biți ajung pentru noduri mici, deoarece Kubo și Node.js rulează în paralel. Un CPU mai rapid scurtează în special ciclul de publicare, timpul până când cititorii văd o postare nouă. La un milion de comentarii ciclul a durat minute, deci alege un desktop, mini PC sau VPS în locul unui Raspberry Pi.

## Stocare

Spațiul ocupat crește odată cu numărul comentariilor. **SQLite** folosește o bază de date per comunitate, circa 2 KB per comentariu. **Kubo** păstrează comentariile, paginile actuale și pe cele anterioare până la următoarea curățare orară. Rezervă circa 20 GB la un milion de comentarii, inclusiv vârfurile. Un forum care șterge discuțiile vechi (implicit după 48 de ore pe 5chan) rămâne mic indiferent de activitate.

Folosește un SSD. SQLite și Kubo scriu permanent. Scrierile mici aleatorii sunt lente pe microSD și uzează cardurile. Conectează un SSD prin USB 3 la Raspberry Pi sau pornește sistemul de pe el. Pe Pi 5 poți folosi și un NVMe HAT.

## Rețea și disponibilitate

- **Lățime de bandă.** Ajunge orice conexiune permanentă în bandă largă. Traficul este text, postări semnate, voturi și pagini cu postări. Încărcarea contează mai mult decât descărcarea deoarece cititorii descarcă pagini de pe nodul tău. Pe măsură ce comunitatea crește, cititorii și [seederii](/content-persistence/#who-keeps-posts-online) împart sarcina.
- **Disponibilitate.** Comunitatea acceptă postări noi numai când nodul este online, fiindcă acesta răspunde provocărilor și acceptă postările. Folosește un calculator pornit permanent.
- **Accesibilitate.** Verifică accesul nodurilor desktop și browserelor cu `bitsocial reachability status` (`bitsocial-cli` de la 0.19.123). Pentru remediere, `bitsocial reachability setup` redirecționează porturile prin UPnP în spatele unui router și obține un certificat acceptat de browsere. Seederii ajută și ei browserele să încarce comunități din spatele routerelor casnice.

## Sistem de operare

- Linux, macOS sau Windows pe 64 de biți. Pe Raspberry Pi folosește Raspberry Pi OS pe 64 de biți.
- Pentru instalarea `bitsocial-cli` prin npm folosește [o versiune Node.js acceptată](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). Imaginea Docker acceptă `linux/amd64` și `linux/arm64`. Vezi [Bitsocial CLI](/developer-tools/cli/).

## Profiluri și aplicații desktop {#profiles-and-desktop-apps}

- **Profiluri.** Conform proiectului [BSIP-14](https://bsips.bitsocial.net/bsip-14/), profilul este o comunitate obișnuită în care publică doar autorul ei. Este cea mai mică unitate găzduită, deci se încadrează în primul rând din tabel. Trecerea de la RPC găzduit la propriul nod de profil pe Raspberry Pi este [calea de ieșire](/flagship-bitsocial-app/#non-custodial-rpc) prevăzută de Bitsocial.
- **Aplicații desktop.** 5chan și Seedit includ Kubo și rulează același nod cu aceeași rutare prin trackere. Cât timp rulează, distribuie comunitățile deschise și consumă puțin mai multă memorie decât `bitsocial-cli` pentru fereastra aplicației. Comunitatea găzduită este online doar cât aplicația e deschisă. Dacă alții depind de ea, folosește `bitsocial-cli` pe un calculator pornit permanent.
