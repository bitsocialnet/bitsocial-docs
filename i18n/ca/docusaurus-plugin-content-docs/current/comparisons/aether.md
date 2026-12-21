---
title: "Bitsocial i Aether"
description: "Comparació dels fòrums de debat entre iguals d’Aether amb Bitsocial pel que fa a l’elecció de moderadors, el filtratge local, la prova de treball i el temps que les publicacions es mantenen en línia."
---

# Bitsocial i Aether

[Aether](https://getaether.net/) és una aplicació de debat entre iguals amb fòrums temàtics, converses organitzades en fils i vots. Com [Seedit](/apps/seedit/), permet crear una comunitat sense haver de demanar espai per allotjar-la a l’operador d’una plataforma.

Les decisions dels moderadors tenen efectes diferents en tots dos sistemes. A Aether, dues persones poden tenir la mateixa còpia d’un fil i discrepar sobre quines respostes cal amagar. A Bitsocial, el node de la comunitat decideix d’entrada quines respostes formen part del fil.

## Com funciona Aether

- **Replicació.** Els nodes d’Aether intenten conservar una còpia dels textos recents de la xarxa, incloses les publicacions de fòrums que el lector no ha obert mai. Quan es connecten, intercanvien canvis. Cada client construeix la seva pròpia vista dels fòrums i els fils a partir d’aquestes dades compartides. Vegeu la [descripció tècnica d’Aether](https://getaether.net/docs/tech/).
- **Identitat i contingut brossa.** Els usuaris signen les aportacions amb un parell de claus. Cada canvi, fins i tot un vot, també inclou una prova de treball basada en Hashcash. El remitent hi dedica temps de càlcul per generar-la i els nodes la verifiquen abans d’acceptar el canvi.
- **Conservació.** El client [estableix per defecte 180 dies](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) tant per a l’historial de la xarxa com per al local. Quan un node arriba al límit de temps o d’espai, comença a descartar els continguts amb l’activitat més antiga.
- **Moderació.** Qui crea el fòrum pot nomenar moderadors. Les seves accions apareixen en un registre públic i cada lector pot desactivar un moderador localment. En el [model de moderació d’Aether](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337), les preferències del lector prevalen sobre la configuració predeterminada del fòrum.

## Diferències

### Què passa quan un moderador elimina una resposta

![Aether — El lector tria (A veu la resposta, B l’amaga). Bitsocial — Retirada acceptada (A veu la retirada, B veu la retirada).](/img/diagrams/aether.svg)

Suposem que un moderador elimina una resposta perquè s’allunya del tema. Aether distribueix l’acció de moderació juntament amb la conversa. Per a qui confia en aquest moderador, la resposta queda amagada. Qui l’ha desactivat encara la pot veure a la seva còpia. Tots dos poden continuar al mateix fòrum.

A Bitsocial, el node de la comunitat comprova la sol·licitud signada del moderador segons els rols que ha assignat el propietari. Si n’accepta l’eliminació, la comunitat publica el canvi per a tothom. Qui hagi desat la resposta original encara en pot tenir una còpia. Cada aplicació també pot filtrar el que mostra. Vegeu [Moderació local](/local-moderation/).

### Qui tria els moderadors

Les [regles electorals d’Aether](https://getaether.net/docs/faq/voting_and_elections/) descriuen una votació contínua. Els participants poden votar per nomenar o destituir un moderador. Els vots són públics i tenen una vigència de sis mesos. El resultat determina l’opció predeterminada per als lectors que no n’han triat cap pel seu compte. La [pestanya Eleccions al codi font publicat del client](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) encara mostra un contingut provisional. Les preguntes freqüents descriuen el procés previst, però aquesta versió de la pestanya no permet votar.

A Bitsocial, el propietari tria els moderadors de la seva comunitat. Dues comunitats amb equips de moderació diferents poden competir pel mateix tema al [directori](/directories/) d’una aplicació. Si una altra comunitat s’adjudica la ruta `/s/funny` a Seedit, els visitants nous hi arriben. La comunitat anterior conserva els seus moderadors, les publicacions i l’adreça.

### On es frena el contingut brossa

Aether encareix la publicació massiva perquè exigeix treball de càlcul per a cada canvi. Un cop una publicació supera els controls de la xarxa, els nodes la poden copiar encara que els seus lectors l’amaguin. A Bitsocial, cada comunitat pot executar una [prova](/custom-challenges/) diferent abans que una publicació entri al seu canal. Una pot demanar un captcha i una altra consultar una llista d’autors autoritzats. Les publicacions rebutjades queden fora de les dades que publica la comunitat.

### Què ha d’emmagatzemar cada lector

La replicació a gran escala d’Aether permet al lector obrir un altre fòrum amb dades que ja té al disc. També implica que una instal·lació nova s’ha de posar al dia de l’activitat de molts més fòrums dels que segueix el lector.

Un client de Bitsocial obté les comunitats i els fils que obre el lector. El node de la comunitat i els nodes que en distribueixen el contingut l’hi serveixen. Cada comunitat tria la seva política de conservació, de manera que un tauler d’imatges efímeres i un fòrum amb anys d’historial poden fer servir el mateix protocol. Per publicar contingut nou cal que el node de la comunitat sigui accessible. Vegeu [On es desen les publicacions i quant de temps duren](/content-persistence/).

## Estat del projecte

L’última entrada del [registre de canvis del client d’escriptori](https://getaether.net/docs/changelog/) d’Aether és `2.0.0.dev.15`, del novembre de 2020. L’[últim commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) a la branca predeterminada del client original és del juliol de 2021. No se sap quants nodes encara intercanvien publicacions.

## Comparació

| Pregunta                         | Aether                                                                                          | Bitsocial                                                                                  |
| -------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Categoria                        | Aplicació de debat entre iguals                                                                 | Xarxa de comunitats entre iguals                                                           |
| Identitat                        | Parells de claus dels usuaris                                                                   | Parells de claus Ed25519 per a usuaris i comunitats                                        |
| Què conserva un node             | Textos recents de diversos fòrums                                                               | Contingut de les comunitats que llegeix o ajuda a distribuir                               |
| Publicació                       | Els nodes intercanvien directament els canvis signats                                           | El node de la comunitat accepta o rebutja cada publicació                                  |
| Control del contingut brossa     | Prova de treball per a cada canvi                                                               | Proves triades per cada comunitat                                                          |
| Moderació                        | Accions públiques que els lectors poden ignorar localment                                       | Els propietaris assignen rols i el node de la comunitat aplica les decisions               |
| Conservació                      | 180 dies per defecte, segons els límits locals                                                  | Cada comunitat fixa la seva política                                                       |
| Navegador                        | Client d’escriptori amb un node integrat                                                        | Node de la xarxa entre iguals en una pestanya del navegador                                |
| Avantatge i limitació principals | Els lectors poden triar moderadors, però els nodes també copien converses que no els interessen | Els lectors trien què baixen, però les publicacions noves depenen del node de la comunitat |
