---
title: "Bitsocial och Freenet"
description: "En jämförelse av Freenet och dess chattapp River med Bitsocial om drift, moderering, integritet och vem som kan godkänna meddelanden när den som skapat rummet är offline."
---

# Bitsocial och Freenet

[Freenet](https://freenet.org/) är ett peer-to-peer-nätverk för att köra appar. I dess gruppchattapp [River](https://github.com/freenet/river) har varje rum en ägare, medlemmar och regler. Freenets noder lagrar rummet och kontrollerar nya meddelanden, så medlemmarna kan fortsätta prata när den som skapat rummet är offline. Även i Bitsocial kan många noder dela en grupps inlägg, men bara gruppens egen nod kan godkänna ett nytt inlägg. **Bitsocial har valt den här lösningen för att varje grupp ska kunna använda vilken spamkontroll som helst som går att uttrycka i kod.**

![I River kontrollerar noderna meddelanden även när ägaren är offline. I Bitsocial utför gruppens nod de kontroller som gruppen själv har valt. Om den stannar pausas publiceringen, men andra noder kan fortfarande dela kopior.](/img/diagrams/freenet.svg)

Två projekt har använt namnet Freenet. Den här sidan gäller nätverket som ursprungligen kallades Locutus och som bytte namn till Freenet 2023. Det äldre nätverket för anonym publicering lever vidare som [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Så fungerar Freenet

- **Kontrakt.** En app definierar sina data och reglerna för att ändra dem i ett litet WebAssembly-program som kallas kontrakt. Noder som lagrar kopior kör samma kod för att kontrollera och slå ihop uppdateringar. Freenet har ingen blockkedja och en ändring i ett rum kräver inget godkännande från resten av nätverket. Se [Så fungerar River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Rum.** Varje River-rum har ett eget kontrakt. Det innehåller ägarens signerade inställningar, medlemslistan, avstängningar och ett begränsat antal nya meddelanden. [Meddelandekontrollerna](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verifierar varje meddelande med skribentens nyckel. En användare har en separat identitet i varje rum.
- **Inträde.** Medlemmar kan bjuda in andra. Ägare av offentliga rum kan också aktivera [öppet inträde](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Då kan en nykomling lämna ett arbetsbevis (proof of work) för att få gå med tillfälligt. Rummet begränsar hur många tillfälliga skribenter och meddelanden från dem som sparas.
- **Moderering.** Inbjudningarna bildar ett träd med ägaren högst upp. Om en medlem bjuder in en vän som sedan bjuder in två andra kan den första medlemmen stänga av vem som helst av de tre. River kallar det [moderering via inbjudningsträdet](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Skillnader

### Vad händer när värden går offline?

Tänk dig att den som skapade ett rum stänger av sin bärbara dator över helgen. En befintlig medlem i River-rummet kan fortfarande skicka ett meddelande. Så länge noderna har rummet kan de själva kontrollera medlemmens signatur och tillämpa rummets regler. Att ändra en inställning som är förbehållen ägaren kräver fortfarande ägarens signatur.

Även i Bitsocial kan ägaren ha datorn avstängd om gruppens nod körs någon annanstans. Om själva noden stannar går det bara att läsa i gruppen. Andra noder kan fortsätta dela den senast publicerade versionen så länge dess signerade post är giltig. De kan varken förnya posten eller godkänna svar. Se [Var inlägg lagras och hur länge de finns kvar](/content-persistence/).

### Vem kan ändra publiceringsreglerna?

Ägaren till ett River-rum kan ändra inställningar som kontraktet erbjuder, till exempel hur många av de senaste meddelandena som ska sparas. Att lägga till ett nytt sätt att släppa in medlemmar är en större förändring. Alla noder som validerar rummet måste kunna kontrollera samma bevis, så kontraktet måste ange hur de ska verifieras.

Den som driver en Bitsocial-grupp kan ändra [kontrollen](/custom-challenges/) på gruppens nod. Exempelvis kan [SpamBlocker](../anti-spam/spamblocker.md) släppa igenom ett svar utan att avbryta samtalet och be den som gång på gång postar samma länk att lösa en CAPTCHA. Tjänsten kan ändra hur den upptäcker spam utan att varje nod behöver lära sig hur riskpoängen beräknas.

**Varför pausas publiceringen när noden är offline?** En annan nod kan verifiera signaturen på gårdagens inlägg. Däremot kan den inte avgöra om dagens svar klarar en privat spamkontroll. En app på Freenet skulle kunna kräva ett signerat godkännande från en tjänst, men då skulle även den tjänsten behöva vara online för varje nytt godkännande.

Så kan grupper på Bitsocial hålla jämna steg med Web2 när spammarna byter taktik. Varje grupp kan förbättra sina kontroller och kräva mindre av seriösa skribenter utan att uppgradera protokollet.

### Vem bestämmer vilka svar som visas på din profil?

I River kan noderna kontrollera om en medlems meddelande följer rummets regler. På Bitsocial kan till och med en enda persons profil vara en grupp. Enligt utkastet till [BSIP-14](https://bsips.bitsocial.net/bsip-14/) väljer du själv vilka kontroller som ska göras om du tillåter svar på din profil. Din profilnod kan ta emot svar även när din telefon är avstängd. Om noden kopplas från kan ingen lägga till ett svar.

### Medlemskap och integritet

Alla som har adressen till ett offentligt River-rum kan läsa där. För att skriva måste man ha fått tillträde. I ett privat rum krypterar River meddelandena, rummets namn och medlemmarnas smeknamn. Noder som lagrar rummet kan fortfarande se antalet medlemmar, vem som bjöd in vem och ungefär när meddelanden skickades. Se [Rivers integritetsmodell](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocial-grupper är offentliga. En läsare kan prenumerera i en app utan att hamna på en medlemslista och en skribent kan försöka publicera direkt. Även om bara skribenter på en lista över godkända användare får skriva kan alla läsa gruppens godkända inlägg. Ägaren tilldelar [moderatorroller](/local-moderation/) oberoende av vem som tog med någon till gruppen.

### Webbläsare

Rivers webbgränssnitt kan ansluta till en [lokal Freenet-nod](https://freenet.org/quickstart/). Med [webbdemon](https://freenet.org/try/) slipper man installera något eftersom den använder en nod som Freenet-teamet driver. I det fallet hanterar operatören också användarens session på sin server.

En Bitsocial-app kan köra noden i en vanlig webbläsarflik. Den kan hämta inlägg från andra noder och publicera direkt i gruppen via pubsub. Se [Peer-to-peer i webbläsaren](/browser-p2p/).

## Jämförelse

| Fråga                        | Freenet och River                                                                | Bitsocial                                                               |
| ---------------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Kategori                     | Peer-to-peer-plattform för appar med en gruppchattapp                            | Peer-to-peer-nätverk för grupper                                        |
| Identitet                    | En separat medlemsnyckel för varje River-rum                                     | Användarnas nyckelpar kan användas i flera grupper                      |
| Var inlägg lagras            | De senaste meddelandena finns i rumsdata som Freenets noder replikerar           | På gruppens nod och de noder som delar innehållet                       |
| Vem godkänner uppdateringar? | Noder som kör rummets kontrakt                                                   | Gruppens nod                                                            |
| Skaparen offline             | Medlemmar kan fortsätta chatta så länge noder tillhandahåller rummet             | Det går att fortsätta publicera om gruppens nod är online               |
| Spamskydd                    | Inbjudningar eller proof of work och begränsningar för tillfälliga medlemmar     | Varje grupp väljer sina egna kontroller                                 |
| Moderering                   | Medlemmar kan stänga av vem som helst i sin gren av inbjudningsträdet            | Ägare tilldelar moderatorroller                                         |
| Integritet                   | Offentliga rum och krypterade privata rum                                        | Offentliga grupper                                                      |
| Webbläsare                   | Webbgränssnitt anslutet till en lokal nod eller en nod som någon annan driver    | Peer-to-peer-nod i en webbläsarflik                                     |
| Viktigaste avvägningen       | Rummet behöver ingen egen värd, men noderna måste kunna kontrollera samma regler | Anpassade kontroller för varje inlägg, men gruppen behöver en nåbar nod |
