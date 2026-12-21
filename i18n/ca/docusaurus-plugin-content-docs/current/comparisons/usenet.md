---
title: "Bitsocial i Usenet"
description: "Comparació dels grups de discussió d’Usenet amb les comunitats de Bitsocial pel que fa a la creació de grups, la moderació de respostes i la continuïtat de les converses quan falla un servidor."
---

# Bitsocial i Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) és una xarxa pública de debat organitzada en grups temàtics anomenats grups de discussió. Dues persones poden llegir el mateix fil i respondre’s a través de servidors de notícies diferents. En una aplicació de Bitsocial com [Seedit](/apps/seedit/), els lectors també poden obtenir còpies d’un fil de nodes diferents.

La diferència es fa evident quan algú respon. En un grup de discussió sense moderació, diversos servidors poden acceptar publicacions noves de manera independent. A Bitsocial, totes les respostes passen pel node de la comunitat perquè les aprovi.

## Com funciona Usenet

- **Grups de discussió.** El lector es connecta a un servidor de notícies i veu els grups que ofereix. Els lectors de notícies i els servidors fan servir el protocol [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) per intercanviar publicacions, anomenades articles.
- **Fils.** Cada article té un `Message-ID` únic. La [capçalera `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) d’una resposta enumera els identificadors dels articles anteriors perquè els lectors de notícies puguin reconstruir la conversa.
- **Distribució.** Els servidors [retransmeten els articles](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) a altres servidors interessats en aquells grups. Un servidor pot rebre el mateix article per diverses vies i fer servir l’identificador per descartar els duplicats.
- **Moderació.** En un grup moderat, els articles s’envien a un [moderador](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) perquè els aprovi abans de distribuir-los. Els servidors també poden filtrar els articles localment, fins i tot en grups sense moderació.

## Diferències

### Crear un grup

Suposem que vols crear un grup sobre la reparació de ràdios antigues. Pots afegir-lo al teu servidor de notícies. Un [missatge de control `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) demana als altres servidors que també el creïn. Cada operador [decideix si accepta la petició](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Si el servidor d’un lector no ofereix el grup, el lector ha de trobar una altra manera d’accedir-hi.

A Bitsocial, crees un [parell de claus per a la comunitat](/identity-and-ownership/), poses en marxa el node de la comunitat i en comparteixes l’adreça. Els lectors hi poden accedir directament, encara que cap aplicació no la inclogui en un [directori](/directories/).

### Qui pot frenar el contingut brossa

![Grup sense moderar — A mostra l’anunci, B l’amaga. Bitsocial — Node rebutja l’anunci, A sense anunci, B sense anunci.](/img/diagrams/usenet.svg)

Si un servidor d’Usenet filtra un anunci d’una botiga de ràdios, els lectors d’un altre servidor encara el poden veure. En un grup moderat, el moderador pot rebutjar l’anunci abans que circuli.

Una comunitat de Bitsocial pot aplicar una [prova](/custom-challenges/) a cada resposta, com ara un captcha per a qui publica per primera vegada. Si el node rebutja la resposta, aquesta no arriba a formar part del fil de la comunitat. Els [moderadors](/local-moderation/) també poden eliminar publicacions més endavant.

### Quan un servidor es desconnecta

Si el teu proveïdor d’Usenet tanca, pots continuar publicant a través d’un altre servidor que ofereixi el grup i permeti publicar-hi. Potser hi trobaràs a faltar articles de fils antics. Els servidors poden establir [períodes de conservació](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) diferents per al mateix grup.

Si el node d’una comunitat de Bitsocial es desconnecta, tota la comunitat passa a ser de només lectura. Els altres nodes poden [continuar servint l’última versió](/content-persistence/) mentre el registre signat sigui vigent. El propietari pot tornar a posar el node en marxa en un altre equip amb la mateixa clau i les mateixes dades.

## Comparació

| Pregunta                         | Usenet                                                                                  | Bitsocial                                                                              |
| -------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Categoria                        | Grups de discussió públics en servidors de notícies interconnectats                     | Xarxa de comunitats entre iguals                                                       |
| Identitat del grup               | Un nom compartit entre servidors                                                        | Un parell de claus de la comunitat                                                     |
| Com es troben els grups          | Grups que ofereix el servidor del lector                                                | Adreces directes i directoris de les aplicacions                                       |
| On es desen les publicacions     | Còpies als servidors participants                                                       | Al node de la comunitat i als nodes que en distribueixen el contingut                  |
| Qui accepta les respostes        | Els servidors que permeten publicar, amb aprovació prèvia als grups moderats            | El node de la comunitat                                                                |
| Control del contingut brossa     | Filtres dels servidors i moderació opcional del grup                                    | Cada comunitat tria les seves proves                                                   |
| Interrupcions del servei         | Els lectors poden canviar a un altre servidor que ofereixi el grup                      | Les publicacions noves han d’esperar que torni el node de la comunitat                 |
| Avantatge i limitació principals | Hi ha diverses vies per publicar, però els servidors poden mostrar historials diferents | Un únic conjunt de regles de publicació, però cal que un node concret sigui accessible |
