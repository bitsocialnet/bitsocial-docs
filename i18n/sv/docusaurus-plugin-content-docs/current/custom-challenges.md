---
title: Anpassade anti-spam-utmaningar
description: "Så kan grupper på Bitsocial fortsätta att förbättra sina spamkontroller och samtidigt kräva mindre av dem som skriver."
---

# Anpassade anti-spam-utmaningar

Du trycker på **Publicera** och ditt svar dyker upp. Du kan just ha klarat en spamkontroll utan att ens se en CAPTCHA.

En **utmaning** är den kontroll som en grupp gör innan den godkänner ett inlägg, ett svar eller en röst. **Varje grupp kan använda vilken kontroll som helst som går att uttrycka i kod.** Gruppens nod kan kontrollera kontots ålder, skribentens rykte, IP-adressen eller en lista över godkända användare. Den kan begära en inbjudningskod, en sms-bekräftelse, en mindre betalning eller bevis på att du äger en token. Den kan också kombinera flera kontroller.

## Så kan SpamBlocker bespara dig ett steg

Säg att du loggar in för att skriva ditt första svar i en grupp som använder [SpamBlocker](./anti-spam/spamblocker.md). Några minuter senare svarar du igen. SpamBlocker kontrollerar det nya svaret och kan återanvända din tidigare inloggning. Om den räcker kan du fortsätta samtalet utan att behöva göra något mer.

![SpamBlocker kontrollerar båda svaren. Du loggar in för det första och nästa går igenom utan att du får någon ny fråga.](/img/diagrams/spamblocker-replies.svg)

Gruppen bestämmer när den ska begära en bekräftelse. Ett inlägg med låg risk kan godkännas automatiskt. Den som postar samma länk flera gånger i snabb följd kan behöva lösa en CAPTCHA eller logga in. Gruppen kan avvisa inlägg som sannolikt är spam direkt. Gruppens anslutningsregler kan också kräva inloggning även vid låg riskpoäng.

## Vem kan svara på dina inlägg?

Enligt utkastet till [BSIP-14](https://bsips.bitsocial.net/bsip-14/) är din profil en grupp där bara du kan starta en tråd. Som standard kan andra inte svara där. Om du tillåter svar **väljer du själv hur din profil kontrollerar dem**.

I dag skapar Seedit profiler där bara ägaren kan publicera inlägg. Tänk dig två personer som använder en app med stöd för svar på profiler. Maya använder SpamBlocker så att återkommande deltagare kan svara utan att logga in igen. Leo godkänner bara svar från personer på sin lista över tillåtna användare. Båda kan ändra sina egna regler utan att det påverkar den andra.

Reglerna gäller för diskussionen på din profil. Om du delar en kopia av ett foruminlägg där gäller forumets regler fortfarande för den ursprungliga tråden.

## Varför gruppens nod behöver vara online

Noder kan dela kopior av godkända inlägg. Bara gruppens egen nod kan godkänna ett nytt inlägg. Om den är offline **pausas publiceringen**. En nod med en kopia av diskussionen har inte rätt att hoppa över kontrollen eller ersätta den med sin egen.

På så sätt kan den som driver gruppen använda privata uppgifter, som en historik över de senaste försöken att publicera, utan att dela dem med alla noder. Varje grupp avgör vilka tjänster den litar på och vad den kräver av skribenterna.

![Samma skribent — Grupp A → Lös en captcha, Grupp B → Ange kod](/img/diagrams/custom-challenges.svg)

## Att hålla jämna steg med Web2

När spammarna byter taktik kan en Web2-sajt ändra hur den upptäcker dem. En grupp på Bitsocial har samma frihet. Den kan börja leta efter upprepade länkar och be enbart dem som skriver misstänkta inlägg att lösa en CAPTCHA. Stamgästerna kan gå direkt tillbaka till samtalet.

[Protokollet](./layman-protocol-explanation.md) definierar hur appen och gruppen utbyter en utmaning och ett svar. Appen bestämmer hur utmaningen ska visas. Den som driver gruppen kan fortsätta att förbättra koden som avgör **när en bekräftelse behövs**, utan att vänta på en protokolluppgradering eller be andra grupper att införa samma regler.
