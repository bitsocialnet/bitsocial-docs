---
title: Canviar l'adreça d'una comunitat
description: Què passa amb les publicacions existents i amb els lectors quan una comunitat rep un nom, el canvia o el deixa d'utilitzar.
---

# Canviar l'adreça d'una comunitat

Canviar l'adreça d'una comunitat no elimina les seves publicacions. Però substituir un nom per un altre de diferent sí que amaga les publicacions fetes amb el nom antic. Per això la comunitat pot semblar buida encara que totes les publicacions continuïn a la seva base de dades.

L'adreça d'una comunitat és el seu nom, com ara `cooking.bso`, o la seva clau pública si no té nom. La clau pública és sempre la mateixa, sigui quin sigui el nom. Canviar el nom i canviar l'adreça són la mateixa acció.

## Què passa amb les publicacions existents

| Canvi                                                         | Publicacions fetes abans del canvi                                                                       |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Afegir un primer nom: de la clau pública a `cooking.bso`      | Continuen visibles                                                                                       |
| Substituir el nom: de `cooking.bso` a `recipes.bso`           | Les publicacions escrites per a `cooking.bso` queden amagades                                            |
| Tornar al nom antic: de `recipes.bso` a `cooking.bso`         | Les publicacions escrites per a `cooking.bso` tornen, i les escrites per a `recipes.bso` queden amagades |
| Deixar d'utilitzar el nom: de `cooking.bso` a la clau pública | Continuen visibles                                                                                       |

Les publicacions amagades tampoc no compten en el nombre de respostes ni en les estadístiques de la comunitat. Les publicacions fetes abans que la comunitat tingués cap nom continuen visibles en tots els casos.

## Per què un nom nou amaga les publicacions antigues

Cada publicació porta la signatura criptogràfica del seu autor, i aquesta signatura inclou el nom de la comunitat per a la qual es va escriure. Les aplicacions rebutgen una publicació signada per a un nom quan apareix en una comunitat amb un altre nom. Per això el node de la comunitat deixa fora aquestes publicacions.

El propietari no pot actualitzar les publicacions antigues, perquè només els seus autors les poden signar. Si una comunitat no té nom, no hi ha cap nom per comparar, i les aplicacions comproven la seva clau pública.

## Què passa amb els lectors

- **Qui obre la comunitat pel nom antic** no segueix el canvi. La seva aplicació rebutja les actualitzacions que porten el nom nou, i no pot publicar amb el nom antic. Ha d'obrir la comunitat pel nom nou o per la clau pública.
- **Qui l'obre per la clau pública** segueix el canvi automàticament.

## Abans de canviar-la

1. **Trieu el nom aviat.** Afegir un primer nom és segur en qualsevol moment. Substituir-lo amaga totes les publicacions fetes amb aquell nom.
2. **Primer, feu que el nom nou apunti a la vostra comunitat.** Poseu la clau pública de la comunitat al registre `bitsocial` del nom. Fins que el registre no sigui correcte, ningú no podrà obrir la comunitat pel nom nou.
3. **Anuncieu l'adreça nova** mentre la gent encara pugui llegir la comunitat a l'antiga.
4. **Conserveu la propietat del nom antic.** Necessiteu aquest nom si voleu tornar enrere, i així ningú més no el pot utilitzar per a una altra comunitat.

El canvi es pot fer al node que allotja la comunitat o des d'un compte amb el rol `owner`. Consulteu [Rols i permisos de la comunitat](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Si les vostres publicacions han desaparegut

Si la comunitat sembla buida després de posar-li un nom nou, hi ha dues maneres de recuperar les publicacions:

- **Tornar al nom antic.** Les publicacions fetes amb aquest nom reapareixen, i les fetes amb el nom més recent queden amagades.
- **Deixar d'utilitzar el nom i fer servir la clau pública.** Les publicacions fetes amb tots els noms de la comunitat es mostren juntes. A partir d'aquell moment, la gent ha d'obrir la comunitat per la clau pública.

## Passar de `.eth` a `.bso`

Aquest és l'únic canvi d'adreça que pot fer que s'eliminin publicacions. Abans, `cooking.eth` i `cooking.bso` es tractaven com el mateix nom, però ara són noms separats que poden tenir propietaris diferents.

La primera vegada que una comunitat s'inicia amb pkc-js 0.0.169 o posterior, una actualització única de la base de dades elimina per sempre les publicacions escrites per a qualsevol nom `.eth` que no sigui el nom actual de la comunitat, juntament amb totes les seves respostes.

El node elimina la seva pròpia còpia de seguretat quan l'actualització acaba bé. Si voleu conservar una còpia d'aquelles publicacions, atureu el node i copieu la base de dades de la comunitat abans d'actualitzar.

L'actualització també elimina les edicions i les accions de moderació fetes amb aquells noms, inclosos els bloquejos d'autors. Després, reviseu els bloquejos i torneu-los a aplicar si cal.

Els canvis de nom posteriors no repeteixen aquesta eliminació.

## Referència tècnica

Les regles exactes, inclosos els codis d'error i com es comproven els registres, són a la documentació de pkc-js sobre [noms i adreces](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
