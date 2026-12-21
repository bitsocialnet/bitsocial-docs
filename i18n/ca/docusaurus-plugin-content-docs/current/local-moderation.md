---
title: Moderació local, no prohibicions globals
description: Què vol dir Bitsocial quan diu que la moderació es manté local.
---

# Moderació local, no prohibicions globals

Bitsocial no està lliure de moderació. És moderació sense un superadministrador a nivell de protocol.

Els propietaris de la comunitat encara estableixen normes per als seus propis espais. Les aplicacions encara decideixen què indexen, classifiquen o destaquen. El que Bitsocial no inclou és una autoritat global que pot confiscar una comunitat o esborrar una identitat de la pròpia xarxa.

Per obtenir una guia més àmplia en anglès senzill sobre la propietat de la comunitat, la publicació, els reptes i les signatures dels moderadors, llegiu [Una explicació completa del protocol Bitsocial](./layman-protocol-explanation.md).

## Com funciona la moderació

- El propietari d'una comunitat pot moderar aquesta comunitat
- Una aplicació pot triar què indexa o mostra
- Un usuari pot passar a una altra comunitat o una altra aplicació

Si una aplicació et filtra, una altra encara pot triar mostrar-te. Si una comunitat et rebutja, una altra comunitat et pot acceptar, o pots crear la teva.

![Un missatge publicat — Aplicació A → Post filtrat, Aplicació B → Post visible](/img/diagrams/local-moderation.svg)

## Rols i permisos de la comunitat

Els valors `owner`, `admin` i `moderator` de `community.roles` atorguen permisos efectius en una sola comunitat. A pkc-js 0.0.101 el node aplica aquestes comprovacions a les publicacions signades rebudes per pubsub.

| Acció                                                                                            | Moderador | Administrador | Propietari |
| ------------------------------------------------------------------------------------------------ | --------- | ------------- | ---------- |
| Moderar contingut, com ara eliminar publicacions, bloquejar fils i aprovar publicacions pendents | Sí        | Sí            | Sí         |
| Editar propietats públiques com el títol, la descripció, les regles i les funcions               | No        | Sí            | Sí         |
| Canviar `community.roles`                                                                        | No        | No            | Sí         |
| Editar l’antic camp `address`                                                                    | No        | No            | Sí         |
| Editar els paràmetres privats `community.settings`, inclosa la configuració dels reptes          | No        | No            | No         |

La moderació usa `createCommentModeration()` i les edicions públiques de la comunitat usen `createCommunityEdit()`. Totes dues són publicacions signades i passen per l’intercanvi de reptes de la comunitat. Un rol no eximeix automàticament dels reptes, però l’operador del node pot configurar excepcions per rol.

S’autentica el signant de la publicació. Un rol es pot assignar a una adreça d’autor derivada d’una clau o a un domini. Aquest ha de coincidir amb el nom declarat per l’autor i resoldre’s en la clau de signatura. Declarar una adreça no basta per obtenir-ne els permisos.

### Rols públics i control de l’allotjament

Els paràmetres privats `community.settings` s’editen amb `community.edit()` al node amfitrió, localment o mitjançant accés RPC privilegiat al node. Inclouen la configuració real dels reptes. El registre públic `community.challenges` només descriu els reptes configurats. Ni tan sols un compte `owner` pot publicar canvis de paràmetres privats per pubsub.

El rol `owner` sol no proporciona la clau privada de la comunitat ni accés al node amfitrió. Iniciar, aturar o eliminar la comunitat allotjada també correspon a la gestió del node. L’autoritat d’edició local de l’operador és independent de l’entrada del compte seleccionat a `community.roles`. Per al control de claus vegeu [Identitat i propietat de la comunitat](./identity-and-ownership.md).

La restricció al propietari s’aplica a camps concrets, no a tota edició potencialment destructiva. A 0.0.101 la comprovació explícita cobreix `roles` i l’antic `address`, però no el camp públic més recent `name`. No garanteix que tota propietat relacionada amb la identitat sigui exclusiva del propietari.

### Implementació i història

Les [comprovacions de permisos de pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) i les [proves d’edició de comunitats](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) defineixen aquests límits. Les [proves de desembre de 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) de Rinse12 ja distingien els tres rols. Rinse12 va confirmar a la [incidència 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) que s’havia implementat l’edició remota de comunitats.

## El que Bitsocial evita

Bitsocial evita el punt d'asfixia de la plataforma familiar on una empresa controla:

- el gràfic social
- la base de dades de moderació
- la superfície del descobriment
- l'espai de noms del compte

Aquest punt central és el que converteix una decisió de política de producte en una prohibició a tota la xarxa.

## El compromís pràctic

La moderació local no vol dir que totes les aplicacions es veuran idèntiques. Vol dir que les conseqüències de la moderació continuen a l'abast:

- les regles de la comunitat s'apliquen dins d'aquesta comunitat
- les regles de l'aplicació s'apliquen dins d'aquesta aplicació
- cap dels dos es converteix automàticament en llei de protocol

Això és el que està intentant preservar "cap prohibició global".
