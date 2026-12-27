---
title: Reptes antispam personalitzats
description: "Com les comunitats de Bitsocial poden continuar millorant els controls antispam i estalviar passos a qui publica."
---

# Reptes antispam personalitzats

Toques **Publica** i s’envia la resposta. Potser acabes de superar un control antispam sense veure cap CAPTCHA.

Un **repte** és la comprovació que fa una comunitat abans d’acceptar una publicació, una resposta o un vot. **Cada comunitat pot aplicar qualsevol control que pugui programar.** El seu node pot comprovar l’antiguitat del compte, la reputació, l’adreça IP o una llista d’autoritzats. Pot demanar un codi d’invitació, una verificació per SMS, un petit pagament o una prova que tens un token. També pot combinar diversos controls.

## Com et pot estalviar un pas SpamBlocker

Imagina que inicies la sessió per publicar la primera resposta en una comunitat que fa servir [SpamBlocker](./anti-spam/spamblocker.md). Al cap d’uns minuts tornes a respondre. SpamBlocker comprova la nova resposta i pot aprofitar l’inici de sessió anterior. Si amb això n’hi ha prou, pots continuar parlant sense que et demani res més.

![SpamBlocker comprova totes dues respostes. Inicies la sessió per a la primera i la següent passa sense que et demani res més.](/img/diagrams/spamblocker-replies.svg)

La comunitat decideix quan demana una verificació. Una publicació de baix risc pot passar automàticament. Si algú publica el mateix enllaç moltes vegades en poc temps, pot ser que hagi de resoldre un CAPTCHA o iniciar la sessió. La comunitat pot rebutjar directament el contingut que probablement sigui brossa. Les regles de connexió també poden exigir que iniciïs la sessió encara que la puntuació de risc sigui baixa.

## Qui pot respondre a les teves publicacions?

Segons l’esborrany de [BSIP-14](https://bsips.bitsocial.net/bsip-14/), el teu perfil és una comunitat on només tu pots obrir un fil. Per defecte, els altres no hi poden respondre. Si actives les respostes, **tu tries com les comprova el teu perfil**.

Actualment, Seedit crea perfils on només pot publicar el propietari. Imagina dues persones que fan servir una aplicació que permet respondre als perfils. La Maya fa servir SpamBlocker perquè els participants habituals puguin respondre sense haver de tornar a iniciar sessió. En Leo només accepta respostes de les persones de la seva llista d’usuaris autoritzats. Cadascú pot canviar les seves regles sense que això afecti l’altre.

Aquestes regles s’apliquen a la conversa del teu perfil. Si hi comparteixes una còpia d’una publicació d’un fòrum, el fil original continua regint-se per les regles del fòrum.

## Per què el node de la comunitat ha d’estar en línia

Els nodes poden compartir còpies de les publicacions acceptades. Només el node de la comunitat en pot acceptar una de nova. Si es desconnecta, **no es pot publicar fins que torni**. Un node amb una còpia del debat no té permís per saltar-se el control ni per substituir-lo pel seu.

Això permet a qui gestiona la comunitat fer servir informació privada, com ara l’historial dels intents recents, sense compartir-la amb tots els nodes. Cada comunitat tria en quins serveis confia i què demana als autors.

![Mateix autor — Comunitat A → Resol un captcha, Comunitat B → Introdueix un codi](/img/diagrams/custom-challenges.svg)

## Seguir el ritme del Web2

Quan canvien les tàctiques de qui envia contingut brossa, un lloc del Web2 pot canviar la manera de detectar-lo. Les comunitats de Bitsocial tenen la mateixa llibertat. Poden començar a detectar enllaços repetits i demanar només als autors de publicacions sospitoses que resolguin un CAPTCHA. Els participants habituals poden continuar la conversa de seguida.

El [protocol](./layman-protocol-explanation.md) defineix com s’intercanvien el repte i la resposta entre l’aplicació i la comunitat. L’aplicació decideix com presentar el repte. Qui gestiona la comunitat pot continuar millorant el codi que decideix **quan cal demanar una verificació**, sense esperar cap actualització del protocol ni demanar a les altres comunitats que adoptin les mateixes regles.
