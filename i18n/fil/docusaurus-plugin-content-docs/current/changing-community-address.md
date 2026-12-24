---
title: Pagpapalit ng Address ng Komunidad
description: Ano ang nangyayari sa mga dati nang post at mambabasa kapag nagkaroon ng pangalan ang komunidad, pinalitan ito, o inalis ito.
---

# Pagpapalit ng Address ng Komunidad

Hindi nabubura ang mga post ng komunidad kapag pinalitan ang address nito. Pero kapag pinalitan ang isang pangalan ng ibang pangalan, natatago ang mga post na ginawa sa ilalim ng lumang pangalan. Kaya puwedeng magmukhang walang laman ang komunidad kahit nasa database pa rin nito ang lahat ng post.

Ang address ng komunidad ay ang pangalan nito, gaya ng `cooking.bso`, o ang pampublikong susi nito kung wala itong pangalan. Hindi nagbabago ang pampublikong susi, anuman ang pangalan. Iisang aksyon lang ang pagpapalit ng pangalan at ang pagpapalit ng address.

## Ano ang nangyayari sa mga dati nang post

| Pagbabago                                                                   | Mga post na ginawa bago ang pagbabago                                                                            |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Pagdagdag ng unang pangalan: mula pampublikong susi papuntang `cooking.bso` | Nakikita pa rin                                                                                                  |
| Pagpapalit ng pangalan: mula `cooking.bso` papuntang `recipes.bso`          | Nakatago ang mga post na ginawa para sa `cooking.bso`                                                            |
| Pagbalik sa lumang pangalan: mula `recipes.bso` papuntang `cooking.bso`     | Bumabalik ang mga post na ginawa para sa `cooking.bso`, at nakatago ang mga post na ginawa para sa `recipes.bso` |
| Pag-alis ng pangalan: mula `cooking.bso` papuntang pampublikong susi        | Nakikita pa rin                                                                                                  |

Hindi na rin kasama ang mga nakatagong post sa bilang ng mga tugon at sa mga estadistika ng komunidad. Ang mga post na ginawa noong wala pang anumang pangalan ang komunidad ay nakikita pa rin sa lahat ng kaso.

## Bakit natatago ang mga lumang post kapag may bagong pangalan

Bawat post ay may digital na lagda ng may-akda nito, at saklaw ng lagda ang pangalan ng komunidad kung para saan ito isinulat. Kapag ang isang post na nilagdaan para sa isang pangalan ay lumabas sa komunidad na iba ang pangalan, tinatanggihan ito ng mga app. Kaya hindi isinasama ng node ng komunidad ang mga post na iyon.

Hindi maa-update ng may-ari ang mga lumang post, dahil ang mga may-akda lang ng mga ito ang makakalagda sa mga ito. Kapag walang pangalan ang komunidad, walang pangalang maihahambing, kaya ang pampublikong susi nito ang sinusuri ng mga app.

## Ano ang nangyayari sa mga mambabasa

- **Ang mga taong nagbubukas ng komunidad gamit ang lumang pangalan** ay hindi awtomatikong nakakasunod sa pagbabago. Tinatanggihan ng app nila ang mga update na may bagong pangalan, at hindi sila makakapag-post sa lumang pangalan. Kailangan nilang buksan ang komunidad gamit ang bagong pangalan o ang pampublikong susi nito.
- **Ang mga taong nagbubukas nito gamit ang pampublikong susi** ay awtomatikong nakakasunod sa pagbabago.

## Bago mo ito palitan

1. **Pumili ng pangalan nang maaga.** Ligtas magdagdag ng unang pangalan kahit kailan. Pero kapag pinalitan ito, maitatago ang lahat ng post na ginawa sa ilalim nito.
2. **Ituro muna ang bagong pangalan sa komunidad mo.** Itakda ang `bitsocial` record ng pangalan sa pampublikong susi ng komunidad. Hangga't hindi tama ang record, walang makakapagbukas ng komunidad gamit ang bagong pangalan.
3. **Ipaalam ang bagong address** habang nababasa pa ng mga tao ang komunidad sa ilalim ng lumang pangalan.
4. **Panatilihing pag-aari mo ang lumang pangalan.** Kailangan mo ito kung gusto mong bumalik, at napipigilan nito ang iba na gamitin ang pangalan para sa ibang komunidad.

Puwedeng gawin ang pagbabago sa node na nagho-host ng komunidad, o ng isang account na may `owner` na role. Tingnan ang [Mga role at pahintulot sa komunidad](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Kung nawala ang mga post mo

Kung mukhang walang laman ang komunidad pagkatapos lagyan ng bagong pangalan, may dalawang paraan para maibalik ang mga post:

- **Bumalik sa lumang pangalan.** Lilitaw muli ang mga post na ginawa sa ilalim nito, at matatago ang mga post na ginawa sa ilalim ng mas bagong pangalan.
- **Alisin ang pangalan at gamitin ang pampublikong susi.** Sama-samang ipapakita ang mga post na ginawa sa ilalim ng lahat ng naging pangalan ng komunidad. Pagkatapos nito, kailangang buksan ng mga tao ang komunidad gamit ang pampublikong susi nito.

## Paglipat mula `.eth` papuntang `.bso`

Ito lang ang pagpapalit ng address na puwedeng mauwi sa pagbura ng mga post. Dati, itinuring na iisang pangalan ang `cooking.eth` at `cooking.bso`, pero ngayon ay magkahiwalay na pangalan na ang mga ito at puwedeng magkaiba ang may-ari.

Sa unang pagsisimula ng komunidad sa pkc-js 0.0.169 o mas bago, may isang beses na pag-upgrade ng database. Permanente nitong binubura ang mga post na ginawa para sa anumang `.eth` na pangalan na hindi ang kasalukuyang pangalan ng komunidad, kasama ang lahat ng tugon sa ilalim ng mga ito.

Binubura ng node ang sarili nitong backup kapag nagtagumpay ang pag-upgrade. Kung gusto mong magtago ng kopya ng mga post na iyon, ihinto ang node at ikaw mismo ang kumopya sa database ng komunidad bago mag-upgrade.

Inaalis din ng upgrade ang mga pag-edit at aksyon sa moderasyon na ginawa sa ilalim ng mga pangalang iyon, kasama ang mga ban sa mga may-akda. Suriin ang mga ban pagkatapos at ipataw ulit ang mga ito kung kailangan.

Hindi na inuulit ng mga susunod na pagpapalit ng pangalan ang pagburang ito.

## Teknikal na sanggunian

Ang eksaktong mga panuntunan, kasama ang mga error code at kung paano sinusuri ang mga record, ay nasa dokumentasyon ng pkc-js tungkol sa [mga pangalan at address](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
