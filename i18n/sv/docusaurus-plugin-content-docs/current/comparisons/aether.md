---
title: "Bitsocial och Aether"
description: "En jämförelse av Aethers peer-to-peer-forum med Bitsocial om val av moderatorer, lokal filtrering, proof of work och hur länge inlägg finns kvar på nätet."
---

# Bitsocial och Aether

[Aether](https://getaether.net/) är en peer-to-peer-app för diskussioner med ämnesforum, trådade samtal och omröstningar. Precis som i [Seedit](/apps/seedit/) kan vem som helst starta en grupp utan att be en plattformsoperatör om plats för den.

Ett moderatorbeslut får olika följder i de två systemen. I Aether kan två personer ha samma kopia av en tråd och vara oense om vilka svar som ska döljas. I Bitsocial avgör gruppens nod vilka svar som över huvud taget kommer med i tråden.

## Så fungerar Aether

- **Replikering.** Aethers noder försöker spara en kopia av nätverkets senaste texter, även inlägg från forum som läsaren aldrig har öppnat. De utbyter ändringar när de ansluter till varandra. Varje klient bygger sin egen vy över forum och trådar utifrån dessa gemensamma data. Se [Aethers tekniska översikt](https://getaether.net/docs/tech/).
- **Identitet och spam.** Användarna signerar sina bidrag med ett nyckelpar. Varje ändring, även en röst, innehåller också ett arbetsbevis (proof of work) baserat på Hashcash. Avsändaren lägger beräkningstid på att skapa beviset och noderna kontrollerar det innan de godtar ändringen.
- **Lagringstid.** Klienten sparar [som standard 180 dagar](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) av både nätverkets och den lokala historiken. När en nod når sin tids- eller utrymmesgräns börjar den ta bort innehåll, först det där det har gått längst tid sedan den senaste aktiviteten.
- **Moderering.** Den som skapar ett forum kan utse moderatorer. Deras åtgärder syns i en offentlig logg och en läsare kan inaktivera en moderator lokalt. I [Aethers modereringsmodell](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) går läsarens egna val före forumets standardinställningar.

## Skillnader

### Vad händer när en moderator tar bort ett svar?

![Aether — Läsaren väljer (A ser svaret, B döljer svar). Bitsocial — Borttagning godkänd (A ser borttagning, B ser borttagning).](/img/diagrams/aether.svg)

Anta att en moderator tar bort ett svar för att det inte hör till ämnet. Aether sprider modereringsåtgärden tillsammans med diskussionen. Svaret döljs för en läsare som litar på moderatorn. Den som har inaktiverat moderatorn kan fortfarande se svaret i sin kopia. Båda kan vara kvar i samma forum.

I Bitsocial kontrollerar gruppens nod moderatorns signerade begäran mot de roller som ägaren har tilldelat. Om noden godkänner borttagningen publicerar gruppen ändringen för alla. Den som sparat det ursprungliga svaret kan fortfarande ha en kopia. Varje app kan också filtrera vad den visar. Se [Lokal moderering](/local-moderation/).

### Vem väljer moderatorerna?

[Aethers valregler](https://getaether.net/docs/faq/voting_and_elections/) beskriver en löpande omröstning. Deltagare kan rösta för att tillsätta eller avsätta en moderator. Rösterna är offentliga och gäller i sex månader. Resultatet blir standardvalet för läsare som inte har gjort ett eget val. [Valfliken i klientens publicerade källkod](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) visar fortfarande en platshållare. Vanliga frågor beskriver hur omröstningen är tänkt att gå till, men i den versionen av fliken går det inte att rösta.

I Bitsocial väljer ägaren moderatorer för sin grupp. Två grupper med olika moderatorteam kan konkurrera om samma ämne i en apps [katalog](/directories/). Om en annan grupp får sökvägen `/s/funny` i Seedit hamnar nya besökare där. Den tidigare gruppen behåller sina moderatorer, sina inlägg och sin adress.

### Var stoppas spam?

Aether gör masspublicering dyr genom att kräva beräkningsarbete för varje ändring. När ett inlägg har klarat nätverkets kontroller kan noder kopiera det även om deras läsare döljer det. I Bitsocial kan varje grupp köra en egen [kontroll](/custom-challenges/) innan ett inlägg kommer med i flödet. En grupp kan kräva en captcha medan en annan kontrollerar en lista över godkända skribenter. Avvisade inlägg ingår inte i de data gruppen publicerar.

### Vad måste varje läsare lagra?

Aethers omfattande replikering gör att en läsare kan öppna ett annat forum med data som redan finns på disken. Det innebär också att en ny installation måste hämta ikapp aktiviteten från betydligt fler forum än dem som läsaren prenumererar på.

En Bitsocial-klient hämtar de grupper och trådar läsaren öppnar. Gruppens nod och de noder som delar innehållet tillhandahåller det. Varje grupp väljer sina egna lagringsregler, så ett bildforum med kortlivade inlägg och ett forum med flera års historik kan använda samma protokoll. För nya inlägg måste gruppens nod gå att nå. Se [Var inlägg lagras och hur länge de finns kvar](/content-persistence/).

## Projektstatus

Den sista posten i Aethers [ändringslogg för skrivbordsklienten](https://getaether.net/docs/changelog/) är `2.0.0.dev.15` från november 2020. Den [senaste incheckningen](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) på den ursprungliga klientens standardgren gjordes i juli 2021. Det är okänt hur många noder som fortfarande utbyter inlägg.

## Jämförelse

| Fråga                  | Aether                                                                           | Bitsocial                                                               |
| ---------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Kategori               | Peer-to-peer-app för diskussioner                                                | Peer-to-peer-nätverk för grupper                                        |
| Identitet              | Användarnas nyckelpar                                                            | Ed25519-nyckelpar för användare och grupper                             |
| Vad sparar en nod?     | Senaste texterna från olika forum                                                | Innehåll från grupper som noden läser eller hjälper till att sprida     |
| Publicering            | Noder utbyter signerade ändringar direkt                                         | Gruppens nod godkänner eller avvisar varje inlägg                       |
| Spamskydd              | Proof of work för varje ändring                                                  | Kontroller som varje grupp väljer                                       |
| Moderering             | Offentliga åtgärder som läsare kan åsidosätta lokalt                             | Ägare tilldelar roller och gruppens nod verkställer beslut              |
| Lagringstid            | Som standard 180 dagar, med lokala begränsningar                                 | Varje grupp bestämmer sina egna regler                                  |
| Webbläsare             | Skrivbordsklient med inbyggd nod                                                 | Peer-to-peer-nod i en webbläsarflik                                     |
| Viktigaste avvägningen | Läsare kan välja moderatorer, men noderna kopierar även orelaterade diskussioner | Läsare väljer vad de hämtar, men nya inlägg är beroende av gruppens nod |
