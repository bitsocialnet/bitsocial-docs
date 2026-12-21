---
title: "Bitsocial și Usenet"
description: "Cum se compară grupurile de discuții Usenet cu comunitățile Bitsocial în privința creării unui grup, a moderării răspunsurilor și a menținerii accesului la discuții când se oprește un server."
---

# Bitsocial și Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) este o rețea publică de discuții organizată în grupuri tematice numite grupuri de știri (newsgroups). Două persoane pot citi același fir de discuție și își pot răspunde prin servere de știri diferite. Și într-o aplicație Bitsocial precum [Seedit](/apps/seedit/), cititorii pot obține copii ale unui fir de discuție de la noduri diferite.

Diferența se vede când cineva răspunde. Într-un grup nemoderat, mai multe servere pot accepta postări noi independent unele de altele. În Bitsocial, fiecare răspuns este trimis spre aprobare nodului propriu al comunității.

## Cum funcționează Usenet

- **Grupuri de știri.** Cititorul se conectează la un server de știri și vede grupurile pe care acesta le oferă. Programele de citire a grupurilor de știri și serverele folosesc protocolul [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) pentru a face schimb de postări, numite articole.
- **Fire de discuție.** Fiecare articol are un identificator unic `Message-ID`. Răspunsul enumeră identificatorii articolelor anterioare în [antetul `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10), astfel încât programele de citire să poată reconstitui conversația.
- **Distribuție.** Serverele [transmit articolele](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) altor servere interesate de grupurile respective. Un server poate primi același articol pe mai multe căi și poate folosi identificatorul pentru a elimina duplicatele.
- **Moderare.** Într-un grup moderat, articolele ajung la un [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) pentru aprobare înainte de distribuire. Serverele pot și să filtreze articolele local, chiar și în grupurile nemoderate.

## Prin ce se deosebesc

### Crearea unui grup

Să presupunem că vrei să creezi un grup despre repararea radiourilor vechi. Îl poți adăuga pe propriul server de știri. Un [mesaj de control `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) le cere și altor servere să creeze grupul. Fiecare operator [decide dacă dă curs cererii](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Cititorii al căror server nu include grupul trebuie să găsească o altă cale de a-l accesa.

În Bitsocial, creezi o [pereche de chei pentru comunitate](/identity-and-ownership/), pornești nodul comunității și distribui adresa acesteia. Cititorii o pot deschide direct, chiar dacă nicio aplicație nu o include într-un [catalog](/directories/).

### Cine poate opri spamul

![Grup nemoderat — A afișează reclama, B o ascunde. Bitsocial — Nodul refuză reclama, A fără reclamă, B fără reclamă.](/img/diagrams/usenet.svg)

Dacă un server Usenet filtrează o reclamă la un magazin de radiouri, cititorii de pe alt server o pot vedea în continuare. Într-un grup moderat, moderatorul poate respinge reclama înainte ca aceasta să circule.

O comunitate Bitsocial poate aplica un [test](/custom-challenges/) la fiecare răspuns, de exemplu un CAPTCHA pentru cei care postează prima dată. Dacă nodul respinge răspunsul, acesta nu va face niciodată parte din firul de discuție al comunității. [Moderatorii](/local-moderation/) pot elimina postări și ulterior.

### Când un server se deconectează

Dacă furnizorul tău de acces la Usenet își încetează activitatea, poți continua să postezi prin alt server care oferă grupul și permite publicarea. S-ar putea să găsești lacune în firele vechi de discuție. Serverele pot stabili [perioade de păstrare](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) diferite pentru același grup.

Dacă nodul unei comunități Bitsocial se deconectează, întreaga comunitate trece în modul doar pentru citire. Celelalte noduri pot [continua să distribuie cea mai recentă versiune](/content-persistence/) cât timp înregistrarea ei semnată este valabilă. Proprietarul poate reporni nodul pe alt computer folosind aceeași cheie și aceleași date.

## Comparație

| Aspect                      | Usenet                                                                | Bitsocial                                                               |
| --------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Categorie                   | Grupuri de știri publice pe servere de știri interconectate           | Rețea peer-to-peer de comunități                                        |
| Identitatea grupului        | Același nume pe servere diferite                                      | O pereche de chei a comunității                                         |
| Găsirea grupurilor          | Grupurile oferite de serverul cititorului                             | Adrese directe și cataloage din aplicații                               |
| Unde se păstrează postările | Copii pe serverele participante                                       | Pe nodul comunității și pe nodurile care îi distribuie conținutul       |
| Cine acceptă răspunsurile   | Serverele care permit publicarea, cu aprobare în grupurile moderate   | Nodul comunității                                                       |
| Combaterea spamului         | Filtre pe servere și moderare opțională a grupurilor                  | Fiecare comunitate își alege testele                                    |
| Întreruperi                 | Cititorii pot trece la alt server care oferă grupul                   | Postările noi așteaptă revenirea nodului comunității                    |
| Principalul compromis       | Mai multe căi de publicare, dar serverele pot afișa istorice diferite | Reguli unitare de publicare, dar un anumit nod trebuie să fie accesibil |
