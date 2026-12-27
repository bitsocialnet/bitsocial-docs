---
title: "Bitsocial i Freenet"
description: "Comparació de Freenet i la seva aplicació de xat River amb Bitsocial pel que fa a l’allotjament, la moderació, la privadesa i qui pot acceptar missatges quan el creador d’una sala es desconnecta."
---

# Bitsocial i Freenet

[Freenet](https://freenet.org/) és una xarxa entre iguals per executar aplicacions. A la seva aplicació de xat en grup, [River](https://github.com/freenet/river), cada sala té un propietari, membres i regles. Els nodes de Freenet emmagatzemen les dades de la sala i comproven els missatges nous, de manera que els membres poden continuar parlant quan el creador es desconnecta. A Bitsocial també hi pot haver molts nodes que serveixin les publicacions d’una comunitat, però només el node de la comunitat mateixa en pot acceptar una de nova. **Bitsocial ho fa així perquè cada comunitat pugui aplicar qualsevol control antispam que pugui programar.**

![Els nodes de River comproven els missatges quan el propietari és fora de línia. El node de Bitsocial aplica els controls de la comunitat. Si s’atura, no es pot publicar, però els altres nodes poden continuar oferint còpies.](/img/diagrams/freenet.svg)

Dos projectes han fet servir el nom Freenet. Aquesta pàgina tracta de la xarxa que originalment es deia Locutus i va adoptar el nom de Freenet el 2023. L’antiga xarxa de publicació anònima continua amb el nom d’[Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Com funciona Freenet

- **Contractes.** Cada aplicació defineix les seves dades i les regles per modificar-les en un petit programa WebAssembly anomenat contracte. Els nodes que en desen còpies executen el mateix codi per verificar i combinar les actualitzacions. Freenet no té cadena de blocs i els canvis en una sala no necessiten l’acord de la resta de la xarxa. Vegeu [Com funciona River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Sales.** Cada sala de River té un contracte propi. Conté la configuració signada pel propietari, la llista de membres, les expulsions i un nombre limitat de missatges recents. Els [controls dels missatges](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verifiquen cada missatge amb la clau de l’autor. Cada usuari té una identitat diferent a cada sala.
- **Admissió.** Els membres poden convidar altres persones. Els propietaris de sales públiques també poden habilitar l’[admissió oberta](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Així, els nouvinguts poden presentar una prova de treball per entrar-hi provisionalment. La sala limita el nombre d’autors provisionals i de missatges d’aquests autors que conserva.
- **Moderació.** Les invitacions formen un arbre amb el propietari al capdamunt. Si un membre convida un amic que després convida dues persones més, el primer membre pot expulsar qualsevol dels tres. River en diu [moderació per arbre d’invitacions](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Diferències

### Què passa si es desconnecta qui allotja la sala

Imaginem que el creador d’una sala apaga el portàtil el cap de setmana. Qui ja és membre de la sala a River encara pot enviar un missatge. Mentre els nodes tinguin les dades de la sala, poden verificar la signatura del membre i aplicar les regles pel seu compte. Per canviar una opció reservada al propietari encara cal la seva signatura.

A Bitsocial, el propietari també pot deixar el portàtil apagat si executa el node de la comunitat en un altre lloc. Si s’atura el node mateix, la comunitat passa a ser de només lectura. Els altres nodes poden continuar servint l’última versió publicada mentre el registre signat sigui vigent. No poden renovar el registre ni acceptar respostes. Vegeu [On es desen les publicacions i quant de temps duren](/content-persistence/).

### Qui pot canviar les regles de publicació

El propietari d’una sala de River pot canviar les opcions que ofereix el contracte, com ara el nombre de missatges recents que cal conservar. Afegir una nova manera d’admetre membres és un canvi més important. Cada node que valida la sala ha de poder comprovar les mateixes proves, de manera que el contracte ha de definir com verificar-les.

Qui gestiona una comunitat de Bitsocial pot canviar el [repte](/custom-challenges/) al node de la comunitat. Per exemple, [SpamBlocker](../anti-spam/spamblocker.md) pot deixar passar una resposta sense interrompre la conversa i demanar a qui publica el mateix enllaç repetidament que resolgui un CAPTCHA. El servei pot canviar la manera de detectar el contingut brossa sense haver d’ensenyar a cada node a calcular la puntuació de risc.

**Per què s’atura la publicació quan el node es desconnecta?** Un altre node pot verificar la signatura de la publicació d’ahir. No pot determinar si la resposta d’avui supera un control antispam privat. Una aplicació de Freenet podria exigir l’aprovació signada d’un servei, però aleshores aquest servei també hauria d’estar en línia per emetre cada nova aprovació.

Així, les comunitats de Bitsocial poden seguir el ritme del Web2 a mesura que canvien les tàctiques de qui envia contingut brossa. Cada responsable pot millorar els controls i demanar menys passos als autors legítims sense haver d’actualitzar el protocol.

### Qui decideix quines respostes apareixen al teu perfil?

A River, els nodes poden comprovar si el missatge d’un membre compleix les regles de la sala. A Bitsocial, fins i tot el perfil d’una sola persona pot ser una comunitat. Segons l’esborrany de [BSIP-14](https://bsips.bitsocial.net/bsip-14/), si actives les respostes al teu perfil, tu tries les comprovacions. El node del teu perfil pot acceptar respostes encara que tinguis el mòbil apagat. Si el node es desconnecta, ningú no hi pot afegir cap resposta.

### Participació i privadesa

Qualsevol persona amb l’adreça d’una sala pública de River en pot llegir els missatges. Per escriure-hi cal que t’hi admetin. En una sala privada, River xifra els missatges, el nom de la sala i els sobrenoms dels membres. Els nodes que emmagatzemen la sala encara poden veure quants membres hi ha, qui ha convidat qui i l’hora aproximada d’enviament dels missatges. Vegeu el [model de privadesa de River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Les comunitats de Bitsocial són públiques. Un lector s’hi pot subscriure des d’una aplicació sense entrar en cap llista de membres i un autor pot provar de publicar-hi immediatament. Encara que una comunitat només deixi escriure als autors d’una llista d’autoritzats, tothom pot llegir les publicacions acceptades. El propietari assigna els [rols de moderació](/local-moderation/) independentment de qui hagi convidat cadascú a la comunitat.

### Navegador

La interfície web de River es pot connectar a un [node local de Freenet](https://freenet.org/quickstart/). La [demostració en línia](https://freenet.org/try/) evita la instal·lació perquè fa servir un node gestionat per l’equip de Freenet. En aquest cas, l’operador també allotja la sessió de l’usuari.

Una aplicació de Bitsocial pot executar el node en una pestanya normal del navegador. Pot obtenir publicacions d’altres nodes i publicar directament a la comunitat mitjançant pubsub. Vegeu [Xarxa entre iguals al navegador](/browser-p2p/).

## Comparació

| Pregunta                         | Freenet i River                                                                                      | Bitsocial                                                                                 |
| -------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Categoria                        | Plataforma d’aplicacions entre iguals amb una aplicació de xat en grup                               | Xarxa de comunitats entre iguals                                                          |
| Identitat                        | Una clau de membre diferent per a cada sala de River                                                 | Parells de claus d’usuari que es poden fer servir en diverses comunitats                  |
| On es desen les publicacions     | Missatges recents a les dades de la sala que repliquen els nodes de Freenet                          | Al node de la comunitat i als nodes que en distribueixen el contingut                     |
| Qui accepta les actualitzacions  | Els nodes que executen el contracte de la sala                                                       | El node de la comunitat                                                                   |
| Creador fora de línia            | Els membres poden continuar xatejant mentre els nodes allotgin la sala                               | Es pot continuar publicant si el node de la comunitat es manté en línia                   |
| Control del contingut brossa     | Invitacions o prova de treball i límits per als membres provisionals                                 | Cada comunitat tria les seves proves                                                      |
| Moderació                        | Els membres poden expulsar qualsevol persona de la seva branca de l’arbre d’invitacions              | Els propietaris assignen rols de moderació                                                |
| Privadesa                        | Sales públiques i sales privades xifrades                                                            | Comunitats públiques                                                                      |
| Navegador                        | Interfície web connectada a un node local o allotjat per tercers                                     | Node de la xarxa entre iguals en una pestanya del navegador                               |
| Avantatge i limitació principals | La sala no necessita cap servidor dedicat, però els nodes han de poder comprovar les mateixes regles | Controls personalitzats a cada publicació, però la comunitat necessita un node accessible |
