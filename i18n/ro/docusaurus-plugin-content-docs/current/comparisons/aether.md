---
title: "Bitsocial și Aether"
description: "Cum se compară forumurile peer-to-peer din Aether cu Bitsocial în privința alegerii moderatorilor, a filtrării locale, a dovezii de lucru și a duratei de disponibilitate a postărilor."
---

# Bitsocial și Aether

[Aether](https://getaether.net/) este o aplicație de discuții peer-to-peer cu forumuri tematice, conversații organizate în fire și voturi. La fel ca [Seedit](/apps/seedit/), le permite oamenilor să creeze o comunitate fără să ceară spațiu de găzduire operatorului unei platforme.

Decizia unui moderator are semnificații diferite în cele două sisteme. În Aether, două persoane pot avea aceeași copie a unui fir de discuție și păreri diferite despre răspunsurile care ar trebui ascunse. În Bitsocial, nodul comunității decide de la bun început ce răspunsuri intră în firul de discuție.

## Cum funcționează Aether

- **Replicare.** Nodurile Aether încearcă să păstreze o copie a textelor recente din rețea, inclusiv postări de pe forumuri pe care cititorul nu le-a deschis niciodată. Când se conectează, fac schimb de modificări. Din aceste date comune, fiecare client își construiește propria reprezentare a forumurilor și a firelor de discuție. Vezi [prezentarea tehnică a aplicației Aether](https://getaether.net/docs/tech/).
- **Identitate și spam.** Utilizatorii își semnează contribuțiile cu o pereche de chei. Fiecare modificare, inclusiv un vot, conține și o dovadă de lucru bazată pe Hashcash. Generarea ei îl costă pe expeditor timp de calcul, iar nodurile o verifică înainte de a accepta modificarea.
- **Păstrarea datelor.** Clientul păstrează atât istoricul rețelei, cât și pe cel local [timp de 180 de zile în mod implicit](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Când un nod atinge limita de timp sau de spațiu, începe să elimine conținutul pentru care ultima activitate este cea mai veche.
- **Moderare.** Creatorul forumului poate numi moderatori. Acțiunile lor apar într-un jurnal public, iar cititorul poate dezactiva local un moderator. În [modelul de moderare](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) din Aether, alegerile cititorului au prioritate față de setările implicite ale forumului.

## Prin ce se deosebesc

### Ce se întâmplă când un moderator elimină un răspuns

![Aether — Cititorul alege (A vede răspunsul, B îl ascunde). Bitsocial — Ștergere aprobată (A vede ștergerea, B vede ștergerea).](/img/diagrams/aether.svg)

Să presupunem că un moderator elimină un răspuns care nu are legătură cu subiectul. Aether distribuie acțiunea de moderare împreună cu discuția. Pentru un cititor care are încredere în acel moderator, răspunsul este ascuns. Cine a dezactivat moderatorul îl poate vedea în continuare în propria copie. Amândoi pot rămâne pe același forum.

În Bitsocial, nodul comunității verifică cererea semnată a moderatorului în raport cu rolurile atribuite de proprietar. Dacă acceptă eliminarea, comunitatea publică modificarea pentru toată lumea. Cine a salvat răspunsul original poate avea încă o copie. Fiecare aplicație poate și să filtreze ce afișează. Vezi [moderarea locală](/local-moderation/).

### Cine alege moderatorii

[Regulile electorale](https://getaether.net/docs/faq/voting_and_elections/) din Aether descriu un vot continuu. Participanții pot vota pentru numirea sau revocarea unui moderator. Voturile publice sunt valabile șase luni, iar rezultatul stabilește opțiunea implicită pentru cititorii care nu au făcut propria alegere. [Fila de alegeri din codul sursă publicat al clientului](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) afișează în continuare doar un conținut provizoriu. Secțiunea de întrebări frecvente descrie procesul de vot prevăzut, însă această versiune a filei nu permite votarea.

În Bitsocial, proprietarul alege moderatorii unei anumite comunități. Două comunități cu echipe diferite de moderatori pot concura pentru același subiect în [catalogul](/directories/) unei aplicații. Dacă altă comunitate câștigă calea `/s/funny` în Seedit, vizitatorii noi ajung acolo. Vechea comunitate își păstrează moderatorii, postările și adresa.

### Unde este oprit spamul

Aether face costisitoare publicarea în masă, cerând un efort de calcul pentru fiecare modificare. După ce o postare trece de verificările rețelei, nodurile o pot copia chiar dacă cititorii lor o ascund. În Bitsocial, fiecare comunitate poate aplica un [test](/custom-challenges/) diferit înainte ca o postare să intre în fluxul ei. Una poate cere un test CAPTCHA, în timp ce alta verifică o listă de autori autorizați. Postările respinse nu intră în datele publicate de acea comunitate.

### Ce trebuie să stocheze fiecare cititor

Replicarea extinsă din Aether îi permite cititorului să deschidă un alt forum folosind date aflate deja pe disc. Totodată, după o instalare nouă trebuie recuperate actualizările de pe mult mai multe forumuri decât cele la care s-a abonat cititorul.

Clientul Bitsocial preia comunitățile și firele de discuție pe care le deschide cititorul. Acestea sunt oferite de nodul comunității și de nodurile care distribuie conținutul. Comunitățile își aleg politicile de păstrare a datelor, astfel încât un forum de imagini de scurtă durată și un forum cu ani de istoric pot folosi același protocol. Pentru postări noi, nodul comunității trebuie să fie accesibil. Vezi [unde și cât timp se păstrează postările](/content-persistence/).

## Starea proiectului

Ultima intrare din [jurnalul de modificări al versiunii desktop](https://getaether.net/docs/changelog/) Aether este `2.0.0.dev.15` din noiembrie 2020. [Ultimul commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) pe ramura implicită a clientului original datează din iulie 2021. Nu se știe câte noduri mai fac schimb de postări.

## Comparație

| Aspect                | Aether                                                                                            | Bitsocial                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Categorie             | Aplicație de discuții peer-to-peer                                                                | Rețea peer-to-peer de comunități                                           |
| Identitate            | Perechi de chei ale utilizatorilor                                                                | Perechi de chei Ed25519 pentru utilizatori și comunități                   |
| Ce păstrează un nod   | Texte recente de pe diverse forumuri                                                              | Conținutul comunităților pe care le citește sau le distribuie              |
| Publicare             | Nodurile fac schimb direct de modificări semnate                                                  | Nodul comunității acceptă sau respinge fiecare postare                     |
| Combaterea spamului   | Dovadă de lucru pentru fiecare modificare                                                         | Teste alese de fiecare comunitate                                          |
| Moderare              | Acțiuni publice pe care cititorii le pot ignora local                                             | Proprietarii atribuie roluri, iar nodul comunității aplică deciziile       |
| Păstrarea datelor     | Implicit 180 de zile, în funcție de limitele locale                                               | Fiecare comunitate își stabilește politica                                 |
| Browser               | Client desktop cu nod integrat                                                                    | Nod peer-to-peer într-o filă a browserului                                 |
| Principalul compromis | Cititorii pot alege moderatorii, dar nodurile copiază și discuții fără legătură cu interesele lor | Cititorii descarcă selectiv, dar postările noi depind de nodul comunității |
