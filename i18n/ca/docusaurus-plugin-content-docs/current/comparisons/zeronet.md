---
title: "Bitsocial i ZeroNet"
description: "Comparació de ZeroNet i el seu fòrum ZeroTalk amb Bitsocial pel que fa a l’allotjament entre iguals, els permisos de publicació, el control del contingut brossa i què passa quan el propietari es desconnecta."
---

# Bitsocial i ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) permet als visitants d’un lloc web baixar-ne els fitxers els uns dels altres i servir-los al visitant següent. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) és un fòrum basat en aquesta xarxa amb fils, respostes i vots positius, molt semblant a [Seedit](/apps/seedit/).

Tant a ZeroTalk com a Bitsocial, els lectors poden ajudar a mantenir una conversa en línia. Què passa si es desconnecta el node del propietari? A ZeroTalk, els autors que ja tenen permís poden continuar publicant a través d’altres nodes. A Bitsocial, els lectors encara poden servir còpies, però les respostes noves han d’esperar que torni a estar en línia el node de la comunitat.

## Com funciona ZeroNet

- **Llocs web.** L’adreça d’un lloc web deriva d’una clau pública. El propietari signa un fitxer `content.json` que enumera els fitxers del lloc i els seus resums criptogràfics. Els nodes comproven la signatura i els resums abans d’acceptar una actualització. ZeroNet fa servir els formats d’adreça i signatura de Bitcoin sense registrar els llocs ni les actualitzacions a la cadena de blocs de Bitcoin. Vegeu les [preguntes freqüents de ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Cerca de nodes.** El client local de ZeroNet demana als rastrejadors de BitTorrent quins nodes serveixen el lloc web. En baixa els fitxers, els serveix a altres visitants i obté els canvis a mesura que s’actualitza el lloc. El navegador obre la interfície web del client local.
- **Diversos autors.** El propietari del lloc pot autoritzar altres claus a signar fitxers en directoris concrets. Les [regles del lloc per al contingut dels usuaris](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) poden restringir els noms i les mides dels fitxers, especificar quins emissors de certificats s’accepten i blocar autors concrets.
- **Publicacions al fòrum.** A [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), cada autor té un directori amb un fitxer `data.json`. Quan algú respon, el seu client [escriu i publica l’actualització](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Els nodes poden comprovar pel seu compte la signatura i el certificat de l’autor segons les regles del fòrum.

## Diferències

### Qui accepta una resposta

![ZeroTalk — Autor → Fitxer signat → Els parells verifiquen. Bitsocial — Autor → Resposta signada → El node verifica.](/img/diagrams/zeronet.svg)

El propietari d’un fòrum ZeroTalk fixa les regles per endavant. Un cop l’autor té un certificat d’un emissor acceptat, ni l’emissor ni el propietari del lloc han de signar cada resposta. Els nodes que disposen de les regles del lloc poden acceptar directament el fitxer nou de l’autor. El propietari continua controlant els canvis al lloc mateix, inclosa la tria dels emissors de confiança.

A Bitsocial, l’autor signa la resposta i l’envia al node de la comunitat. Aquest node comprova la publicació, executa la prova de la comunitat i decideix si hi inclou la resposta. Els altres nodes poden difondre el resultat, però distribuir el contingut d’una comunitat no els dona autoritat per acceptar publicacions en nom seu. Vegeu [Protocol entre iguals](/peer-to-peer-protocol/).

### Control del contingut brossa

La [configuració d’exemple de ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) accepta certificats de `zeroid.bit` i `kxoid.bit` i assigna per defecte 20.000 bytes a cada autor. Les regles poden concedir més espai a un autor o excloure’l del tot. Els nouvinguts necessiten un emissor de confiança per al lloc, encara que hi hagi molts nodes que serveixin el fòrum. Altres llocs de ZeroNet poden triar regles diferents.

Els usuaris de Bitsocial poden generar un parell de claus localment. Qui gestiona cada comunitat pot executar el seu propi codi abans d’acceptar una publicació. Per exemple, una comunitat pot demanar que resolgui un captcha qui publica per primera vegada i estalviar-lo a qui ja hi ha participat. Vegeu [Proves personalitzades contra el contingut brossa](/custom-challenges/).

### Què continua en línia

Un node de ZeroNet conserva una còpia local del lloc, inclòs el codi que el mostra. Un visitant pot tornar a obrir sense connexió les pàgines que ha baixat. Un visitant nou encara necessita un node accessible que tingui els fitxers.

A Bitsocial, la comunitat i l’aplicació són independents. [5chan](/apps/5chan/) i Seedit poden mostrar la mateixa comunitat amb dissenys diferents. Si el node de la comunitat s’atura, els altres nodes poden servir l’última versió publicada mentre el registre signat sigui vigent. Un cop caducat, qui tingui l’identificador de contingut d’una publicació encara la pot recuperar si algun node l’ha conservada. Vegeu [On es desen les publicacions i quant de temps duren](/content-persistence/).

### Navegador

Amb la configuració habitual de ZeroNet, s’executa un client independent a l’ordinador del visitant. Les aplicacions de Bitsocial poden executar un node de la xarxa entre iguals dins d’una pestanya del navegador. Els usuaris d’ordinador també poden ajudar a distribuir el contingut de les comunitats que llegeixen. Vegeu [Xarxa entre iguals al navegador](/browser-p2p/).

## Estat del projecte

L’[últim commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) a la branca predeterminada del repositori original de ZeroNet és del 25 de gener de 2021. Aquesta comparació tracta d’aquell client i de l’exemple original de ZeroTalk. Les bifurcacions com [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) tenen el seu propi historial de desenvolupament.

## Comparació

| Pregunta                          | ZeroNet i ZeroTalk                                                                                | Bitsocial                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Categoria                         | Llocs web entre iguals, inclosos els fòrums                                                       | Xarxa de comunitats entre iguals                                                       |
| Identitat                         | Claus del lloc i, a ZeroTalk, claus certificades dels autors                                      | Parells de claus Ed25519 per a usuaris i comunitats                                    |
| On es desen les publicacions      | Als fitxers dels autors que copien els nodes que serveixen el lloc                                | Al node de la comunitat i als nodes que en distribueixen el contingut                  |
| Qui accepta les publicacions      | Cada node comprova les regles signades del lloc                                                   | El node de la comunitat                                                                |
| Control del contingut brossa      | Emissors acceptats, límits dels fitxers i expulsions a ZeroTalk                                   | Cada comunitat tria les seves proves                                                   |
| Node del propietari fora de línia | Els autors certificats poden continuar publicant a través dels altres nodes                       | Els nodes poden servir còpies, però les publicacions noves han d’esperar               |
| Navegador                         | Interfície web servida per un client local                                                        | Node de la xarxa entre iguals en una pestanya del navegador                            |
| Avantatge i limitació principals  | Es pot continuar publicant sense el propietari, però els nouvinguts depenen d’un emissor acceptat | Controls flexibles a cada publicació, però el node de la comunitat ha d’estar en línia |
