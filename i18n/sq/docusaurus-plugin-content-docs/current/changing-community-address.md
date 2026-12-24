---
title: Ndryshimi i adresës së një komuniteti
description: Çfarë ndodh me postimet ekzistuese dhe me lexuesit kur një komunitet merr një emër, e ndryshon ose heq dorë prej tij.
---

# Ndryshimi i adresës së një komuniteti

Ndryshimi i adresës së një komuniteti nuk i fshin postimet e tij. Por zëvendësimi i një emri me një emër tjetër i bën të padukshme postimet e bëra me emrin e vjetër. Prandaj komuniteti mund të duket bosh, edhe pse çdo postim është ende në bazën e tij të të dhënave.

Adresa e një komuniteti është emri i tij, për shembull `cooking.bso`, ose çelësi i tij publik nëse nuk ka emër. Çelësi publik mbetet i njëjtë, cilido qoftë emri. Ndryshimi i emrit dhe ndryshimi i adresës janë i njëjti veprim.

## Çfarë ndodh me postimet ekzistuese

| Ndryshimi                                                   | Postimet e bëra para ndryshimit                                                                              |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Shtimi i emrit të parë: nga çelësi publik te `cooking.bso`  | Mbeten të dukshme                                                                                            |
| Zëvendësimi i emrit: nga `cooking.bso` te `recipes.bso`     | Postimet e shkruara për `cooking.bso` bëhen të padukshme                                                     |
| Kthimi te emri i vjetër: nga `recipes.bso` te `cooking.bso` | Postimet e shkruara për `cooking.bso` rishfaqen, ndërsa ato të shkruara për `recipes.bso` bëhen të padukshme |
| Heqja e emrit: nga `cooking.bso` te çelësi publik           | Mbeten të dukshme                                                                                            |

Postimet e padukshme nuk llogariten më as në numrin e përgjigjeve, as në statistikat e komunitetit. Postimet e bëra para se komuniteti të kishte ndonjë emër mbeten të dukshme në çdo rast.

## Pse një emër i ri i bën të padukshme postimet e vjetra

Çdo postim mban nënshkrimin kriptografik të autorit të tij, dhe nënshkrimi përfshin emrin e komunitetit për të cilin është shkruar. Aplikacionet e refuzojnë një postim të nënshkruar për një emër kur ai shfaqet në një komunitet me një emër tjetër. Prandaj nyja e komunitetit i lë jashtë këto postime.

Pronari nuk mund t'i përditësojë postimet e vjetra, sepse vetëm autorët e tyre mund t'i nënshkruajnë. Kur një komunitet nuk ka emër, nuk ka emër për të krahasuar, ndaj aplikacionet kontrollojnë çelësin e tij publik.

## Çfarë ndodh me lexuesit

- **Ata që e hapin komunitetin me emrin e vjetër** nuk e ndjekin ndryshimin. Aplikacioni i tyre i refuzon përditësimet që mbajnë emrin e ri, dhe ata nuk mund të postojnë me emrin e vjetër. Duhet ta hapin komunitetin me emrin e ri ose me çelësin e tij publik.
- **Ata që e hapin me çelësin publik** e ndjekin ndryshimin automatikisht.

## Para se ta ndryshoni

1. **Zgjidheni emrin herët.** Shtimi i emrit të parë është i sigurt në çdo kohë. Zëvendësimi i tij i bën të padukshme të gjitha postimet e bëra me atë emër.
2. **Së pari, drejtojeni emrin e ri te komuniteti juaj.** Vendosni çelësin publik të komunitetit në regjistrimin `bitsocial` të emrit. Derisa regjistrimi të jetë i saktë, askush nuk mund ta hapë komunitetin me emrin e ri.
3. **Njoftoni adresën e re** ndërsa njerëzit mund ta lexojnë ende komunitetin në adresën e vjetër.
4. **Mbajeni emrin e vjetër në pronësinë tuaj.** Ju duhet nëse doni të ktheheni te ai, dhe kështu askush tjetër nuk mund ta përdorë për një komunitet tjetër.

Ndryshimi mund të bëhet në nyjen që e mban komunitetin, ose nga një llogari me rolin `owner`. Shihni [Rolet dhe lejet e komunitetit](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Nëse postimet tuaja janë zhdukur

Nëse komuniteti duket bosh pas një emri të ri, ka dy mënyra për t'i kthyer postimet:

- **Kthehuni te emri i vjetër.** Postimet e bëra me atë emër rishfaqen, ndërsa postimet e bëra me emrin më të ri bëhen të padukshme.
- **Hiqeni emrin dhe përdorni çelësin publik.** Postimet e bëra me të gjithë emrat e komunitetit shfaqen së bashku. Pas kësaj, njerëzit duhet ta hapin komunitetin me çelësin e tij publik.

## Kalimi nga `.eth` te `.bso`

Ky është i vetmi ndryshim adrese që mund të çojë në fshirjen e përhershme të postimeve. Dikur `cooking.eth` dhe `cooking.bso` trajtoheshin si i njëjti emër, por tani janë emra të ndarë që mund të kenë pronarë të ndryshëm.

Herën e parë që një komunitet niset me pkc-js 0.0.169 ose më të ri, një përditësim i bazës së të dhënave, që kryhet vetëm një herë, i fshin përgjithmonë postimet e shkruara për çdo emër `.eth` që nuk është emri aktual i komunitetit, bashkë me të gjitha përgjigjet nën to.

Nyja e fshin kopjen e vet rezervë sapo përditësimi përfundon me sukses. Për të ruajtur një kopje të atyre postimeve, ndaleni nyjën dhe kopjojeni vetë bazën e të dhënave të komunitetit para përditësimit.

Përditësimi fshin përgjithmonë edhe redaktimet dhe veprimet e moderimit të bëra me ata emra, përfshirë përjashtimet e autorëve. Kontrolloni përjashtimet më pas dhe vendosini përsëri nëse duhet.

Ndryshimet e mëvonshme të emrit nuk e përsërisin këtë fshirje.

## Referencë teknike

Rregullat e sakta, përfshirë kodet e gabimeve dhe mënyrën si kontrollohen regjistrimet, janë në dokumentacionin e pkc-js për [emrat dhe adresat](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
