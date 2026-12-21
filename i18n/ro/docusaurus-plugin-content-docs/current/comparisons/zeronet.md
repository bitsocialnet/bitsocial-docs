---
title: "Bitsocial și ZeroNet"
description: "Cum se compară ZeroNet și forumul său ZeroTalk cu Bitsocial în privința găzduirii pe noduri, a drepturilor de publicare, a combaterii spamului și a efectelor deconectării proprietarului."
---

# Bitsocial și ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) le permite vizitatorilor unui site să descarce fișierele acestuia unii de la alții și să le ofere următorului vizitator. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) este un forum construit pe această rețea, cu fire de discuție, răspunsuri și voturi pozitive, la fel ca [Seedit](/apps/seedit/).

Atât în ZeroTalk, cât și în Bitsocial, cititorii pot contribui la menținerea unei discuții online. Ce se întâmplă dacă nodul proprietarului se deconectează? În ZeroTalk, autorii care au deja permisiunea pot continua să publice prin alte noduri. În Bitsocial, cititorii pot distribui în continuare copii, dar răspunsurile noi trebuie să aștepte revenirea nodului comunității.

## Cum funcționează ZeroNet

- **Site-uri.** Adresa unui site este derivată dintr-o cheie publică. Proprietarul semnează un fișier `content.json` care enumeră fișierele site-ului și valorile lor hash. Nodurile verifică semnătura și valorile hash înainte de a accepta o actualizare. ZeroNet folosește formatele de adrese și semnături ale Bitcoin fără să înscrie site-urile sau actualizările în blockchainul Bitcoin. Vezi [întrebările frecvente despre ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Găsirea nodurilor.** Clientul local ZeroNet solicită trackerelor BitTorrent lista nodurilor care distribuie site-ul. Descarcă fișierele de la aceste noduri, le oferă altor vizitatori și preia modificările pe măsură ce site-ul este actualizat. Browserul deschide interfața web a clientului local.
- **Mai mulți autori.** Proprietarul site-ului poate permite semnarea fișierelor din anumite directoare cu alte chei. [Regulile pentru conținutul utilizatorilor](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) pot limita numele și dimensiunile fișierelor, pot stabili ce emitenți de certificate sunt acceptați și pot bloca anumiți autori.
- **Postări pe forum.** În [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), fiecare autor are un director cu un fișier `data.json`. Când cineva răspunde, clientul său [scrie și publică actualizarea](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Nodurile pot verifica singure semnătura și certificatul autorului conform regulilor forumului.

## Prin ce se deosebesc

### Cine acceptă un răspuns

![ZeroTalk — Autor → Fișier semnat → Nodurile verifică. Bitsocial — Autor → Răspuns semnat → Nodul verifică.](/img/diagrams/zeronet.svg)

Proprietarul unui forum ZeroTalk stabilește regulile dinainte. Odată ce autorul are un certificat de la un emitent acceptat, nici emitentul, nici proprietarul site-ului nu trebuie să semneze fiecare răspuns. Nodurile care cunosc regulile site-ului pot accepta direct noul fișier al autorului. Proprietarul controlează în continuare modificările site-ului propriu-zis, inclusiv alegerea emitenților de încredere.

În Bitsocial, autorul semnează răspunsul și îl trimite nodului comunității. Acesta verifică postarea, rulează testul stabilit de comunitate și decide dacă include răspunsul. Alte noduri pot distribui rezultatul, dar faptul că distribuie conținutul comunității nu le dă dreptul să accepte postări în numele ei. Vezi [protocolul peer-to-peer](/peer-to-peer-protocol/).

### Combaterea spamului

[Exemplul de configurare ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) acceptă certificate de la `zeroid.bit` și `kxoid.bit` și alocă implicit fiecărui autor 20.000 de octeți. Regulile îi pot acorda unui autor mai mult spațiu sau îi pot interzice complet accesul. Un nou-venit are nevoie de un emitent în care site-ul are încredere, chiar dacă numeroase noduri distribuie forumul. Alte site-uri ZeroNet pot alege reguli diferite.

Utilizatorii Bitsocial pot genera local o pereche de chei. Fiecare administrator de comunitate poate rula propriul cod înainte de a accepta o postare. De exemplu, o comunitate îi poate cere unui autor să rezolve un test CAPTCHA la prima postare și îi poate permite să sară peste el la revenire. Vezi [testele antispam personalizate](/custom-challenges/).

### Ce rămâne online

Un nod ZeroNet păstrează o copie locală a site-ului, inclusiv codul care îl afișează. Un vizitator poate redeschide paginile descărcate și fără conexiune la rețea. Un vizitator nou are în continuare nevoie de un nod accesibil care să aibă fișierele.

În Bitsocial, comunitatea și aplicația sunt separate. [5chan](/apps/5chan/) și Seedit pot afișa aceeași comunitate cu aranjamente diferite ale paginii. Dacă nodul comunității se oprește, celelalte noduri pot distribui ultima versiune publicată cât timp înregistrarea ei semnată este valabilă. După expirarea înregistrării, un cititor care are identificatorul de conținut al unei postări o poate descărca în continuare dacă un nod a păstrat-o. Vezi [unde și cât timp se păstrează postările](/content-persistence/).

### Browser

În configurația obișnuită a ZeroNet, pe dispozitivul vizitatorului rulează un client separat. Aplicațiile Bitsocial pot rula un nod peer-to-peer într-o filă a browserului. Utilizatorii de computere pot ajuta și la distribuirea conținutului comunităților pe care le citesc. Vezi [comunicarea peer-to-peer în browser](/browser-p2p/).

## Starea proiectului

[Ultimul commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) pe ramura implicită a depozitului original ZeroNet datează din 25 ianuarie 2021. Comparația vizează acel client și exemplul original ZeroTalk. Proiectele derivate, precum [ZeroNetX](https://github.com/ZeroNetX/ZeroNet), au propriul istoric de dezvoltare.

## Comparație

| Aspect                          | ZeroNet și ZeroTalk                                                                      | Bitsocial                                                                                |
| ------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Categorie                       | Site-uri peer-to-peer, inclusiv forumuri                                                 | Rețea peer-to-peer de comunități                                                         |
| Identitate                      | Chei de site și, în ZeroTalk, chei certificate ale autorilor                             | Perechi de chei Ed25519 pentru utilizatori și comunități                                 |
| Unde se păstrează postările     | În fișierele autorilor, copiate de nodurile care distribuie site-ul                      | Pe nodul comunității și pe nodurile care îi distribuie conținutul                        |
| Cine acceptă postările          | Fiecare nod verifică regulile semnate ale site-ului                                      | Nodul comunității                                                                        |
| Combaterea spamului             | Emitenți acceptați, limite pentru fișiere și blocări în ZeroTalk                         | Fiecare comunitate își alege testele                                                     |
| Nodul proprietarului deconectat | Autorii cu certificat pot publica în continuare prin alte noduri                         | Nodurile pot distribui copii, dar postările noi așteaptă                                 |
| Browser                         | Interfață web oferită de un client local                                                 | Nod peer-to-peer într-o filă a browserului                                               |
| Principalul compromis           | Publicarea poate continua fără proprietar, dar nou-veniții depind de un emitent acceptat | Verificări flexibile pentru fiecare postare, dar nodul comunității trebuie să fie online |
