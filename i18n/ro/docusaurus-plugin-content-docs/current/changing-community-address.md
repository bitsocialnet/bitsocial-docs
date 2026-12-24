---
title: Schimbarea adresei unei comunități
description: Ce se întâmplă cu postările existente și cu cititorii când o comunitate primește un nume, îl schimbă sau renunță la el.
---

# Schimbarea adresei unei comunități

Schimbarea adresei unei comunități nu îi șterge postările. Însă înlocuirea unui nume cu altul ascunde postările făcute sub numele vechi. De aceea comunitatea poate părea goală, deși toate postările sunt încă în baza ei de date.

Adresa unei comunități este numele ei, de exemplu `cooking.bso`, sau cheia ei publică, dacă nu are nume. Cheia publică rămâne aceeași, oricare ar fi numele. Schimbarea numelui și schimbarea adresei sunt aceeași acțiune.

## Ce se întâmplă cu postările existente

| Schimbare                                                       | Postări făcute înainte de schimbare                                                             |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Adăugarea primului nume: de la cheia publică la `cooking.bso`   | Rămân vizibile                                                                                  |
| Înlocuirea numelui: de la `cooking.bso` la `recipes.bso`        | Postările scrise pentru `cooking.bso` sunt ascunse                                              |
| Revenirea la numele vechi: de la `recipes.bso` la `cooking.bso` | Postările scrise pentru `cooking.bso` reapar, iar cele scrise pentru `recipes.bso` sunt ascunse |
| Renunțarea la nume: de la `cooking.bso` la cheia publică        | Rămân vizibile                                                                                  |

Postările ascunse nu mai sunt incluse nici în numărul de răspunsuri, nici în statisticile comunității. Postările făcute înainte ca comunitatea să aibă vreun nume rămân vizibile în toate cazurile.

## De ce un nume nou ascunde postările vechi

Fiecare postare poartă semnătura criptografică a autorului ei, iar semnătura include numele comunității pentru care a fost scrisă. Aplicațiile resping o postare semnată pentru un nume atunci când apare într-o comunitate cu alt nume. De aceea nodul comunității lasă deoparte aceste postări.

Proprietarul nu poate actualiza postările vechi, pentru că numai autorii lor le pot semna. Dacă o comunitate nu are nume, nu există niciun nume de comparat, așa că aplicațiile îi verifică cheia publică.

## Ce se întâmplă cu cititorii

- **Cei care deschid comunitatea după numele vechi** nu urmează schimbarea. Aplicația lor refuză actualizările care poartă numele nou, iar ei nu pot posta sub numele vechi. Trebuie să deschidă comunitatea după numele nou sau după cheia publică.
- **Cei care o deschid după cheia publică** urmează schimbarea automat.

## Înainte de a o schimba

1. **Alegeți numele din timp.** Adăugarea primului nume este sigură oricând. Înlocuirea lui ascunde toate postările făcute sub el.
2. **Faceți mai întâi ca numele nou să indice spre comunitatea dumneavoastră.** Puneți cheia publică a comunității în înregistrarea `bitsocial` a numelui. Până când înregistrarea nu este corectă, nimeni nu poate deschide comunitatea după numele nou.
3. **Anunțați adresa nouă** cât timp oamenii mai pot citi comunitatea la cea veche.
4. **Rămâneți proprietarul numelui vechi.** Aveți nevoie de el dacă vreți să reveniți, iar astfel nimeni altcineva nu îl poate folosi pentru o altă comunitate.

Schimbarea se poate face pe nodul care găzduiește comunitatea sau dintr-un cont cu rolul `owner`. Consultați [Rolurile și permisiunile comunității](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Dacă postările au dispărut

Dacă comunitatea pare goală după ce a primit un nume nou, există două moduri de a readuce postările:

- **Reveniți la numele vechi.** Postările făcute sub el reapar, iar cele făcute sub numele mai nou sunt ascunse.
- **Renunțați la nume și folosiți cheia publică.** Postările făcute sub toate numele comunității sunt afișate împreună. De atunci, oamenii trebuie să deschidă comunitatea după cheia ei publică.

## Trecerea de la `.eth` la `.bso`

Aceasta este singura schimbare de adresă care poate duce la ștergerea postărilor. `cooking.eth` și `cooking.bso` erau tratate cândva ca același nume, dar acum sunt nume separate, care pot avea proprietari diferiți.

Prima dată când o comunitate pornește cu pkc-js 0.0.169 sau o versiune ulterioară, o actualizare unică a bazei de date șterge definitiv postările scrise pentru orice nume `.eth` care nu este numele actual al comunității, împreună cu toate răspunsurile la ele.

Nodul își șterge propria copie de rezervă imediat ce actualizarea reușește. Pentru a păstra o copie a acelor postări, opriți nodul și copiați chiar dumneavoastră baza de date a comunității înainte de actualizare.

Actualizarea șterge și editările și acțiunile de moderare făcute sub acele nume, inclusiv interdicțiile autorilor. Verificați apoi interdicțiile și aplicați-le din nou dacă este nevoie.

Schimbările de nume ulterioare nu repetă această ștergere.

## Referință tehnică

Regulile exacte, inclusiv codurile de eroare și modul în care sunt verificate înregistrările, se găsesc în documentația pkc-js despre [nume și adrese](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
