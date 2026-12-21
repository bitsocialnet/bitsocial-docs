---
title: Místní moderování, nikoli globální zákazy
description: Co znamená Bitsocial, když říká, že umírněnost zůstává místní.
---

# Místní moderování, nikoli globální zákazy

Bitsocial není bez moderování. Jedná se o moderování bez supersprávce na úrovni protokolu.

Majitelé komunit si stále stanovují pravidla pro své vlastní prostory. Aplikace stále rozhodují o tom, co indexují, hodnotí nebo zvýrazní. Co Bitsocial nezahrnuje, je globální autorita, která může zabavit komunitu nebo vymazat identitu ze samotné sítě.

Chcete-li získat širší jednoduchý anglický návod na vlastnictví komunity, publikování, výzvy a podpisy moderátorů, přečtěte si [Kompletní laické vysvětlení protokolu Bitsocial](./layman-protocol-explanation.md).

## Jak funguje moderování

- Vlastník komunity může tuto komunitu moderovat
- Aplikace si může vybrat, co bude indexovat nebo zobrazovat
- Uživatel se může přesunout do jiné komunity nebo jiné aplikace

Pokud vás jedna aplikace filtruje, jiná aplikace se stále může rozhodnout, že vám ji zobrazí. Pokud vás jedna komunita odmítne, může vás přijmout jiná komunita nebo si můžete vytvořit vlastní.

![Jeden zveřejněný příspěvek — Aplikace A → Odfiltrováno, Aplikace B → Viditelný](/img/diagrams/local-moderation.svg)

## Role a oprávnění v komunitě

Hodnoty `owner`, `admin` a `moderator` v `community.roles` udělují skutečná oprávnění v rámci jedné komunity. V pkc-js 0.0.101 uzel komunity takto kontroluje podepsané publikace přijaté přes pubsub.

| Akce                                                                                       | Moderátor | Správce | Vlastník |
| ------------------------------------------------------------------------------------------ | --------- | ------- | -------- |
| Moderovat obsah, například mazat příspěvky, zamykat vlákna a schvalovat čekající příspěvky | Ano       | Ano     | Ano      |
| Měnit veřejné vlastnosti jako název, popis, pravidla a funkce                              | Ne        | Ano     | Ano      |
| Měnit `community.roles`                                                                    | Ne        | Ne      | Ano      |
| Upravit původní pole `address`                                                             | Ne        | Ne      | Ano      |
| Měnit soukromé `community.settings` včetně nastavení výzev                                 | Ne        | Ne      | Ne       |

Moderování používá `createCommentModeration()`, veřejné úpravy komunity `createCommunityEdit()`. Obě jsou podepsané publikace a procházejí výměnou výzev s komunitou. Role automaticky neobchází výzvy, ale provozovatel uzlu může pro určité role nastavit výjimky.

Kontrola role ověřuje podepisujícího. Záznam může uvádět adresu autora odvozenou z klíče nebo doménu. Doména musí odpovídat jménu uvedenému autorem a odkazovat na podpisový klíč. Samotné uvedení adresy nedává její oprávnění.

### Veřejné role a správa hostování

Soukromé `community.settings` se mění přes `community.edit()` na hostitelském uzlu, místně nebo přes privilegované RPC. Patří sem skutečné nastavení výzev. Veřejný záznam `community.challenges` nastavené výzvy pouze popisuje. Ani účet s rolí `owner` nemůže zveřejnit změnu soukromých nastavení přes pubsub.

Role `owner` sama nedává soukromý klíč komunity ani přístup k hostitelskému uzlu. Spuštění, zastavení a odstranění hostované komunity jsou také operace správy uzlu. Místní právo provozovatele upravovat komunitu je nezávislé na záznamu vybraného účtu v `community.roles`. Správu klíčů popisuje [Identita a vlastnictví komunity](./identity-and-ownership.md).

Omezení na vlastníka platí pro konkrétní pole, nikoli pro všechny potenciálně ničivé změny. Verze 0.0.101 výslovně kontroluje `roles` a původní `address`, ale ne novější veřejné pole `name`. Nelze tedy předpokládat, že každou vlastnost identity mění pouze vlastník.

### Implementace a historie

Hranice určují [kontroly oprávnění v pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) a [testy úprav komunity](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265). Už [testy z prosince 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) od Rinse12 rozlišují tři role. V [hlášení č. 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) potvrdil implementaci vzdálených úprav komunity.

## Čemu se Bitsocial vyhýbá

Bitsocial se vyhýbá známému škrtícímu bodu platformy, kde jedna společnost ovládá:

- sociální graf
- databázi moderování
- povrch objevu
- jmenný prostor účtu

Ústředním bodem je to, co mění rozhodnutí o produktové politice v celosíťový zákaz.

## Praktický kompromis

Místní moderování neznamená, že každá aplikace bude vypadat stejně. To znamená, že důsledky umírněnosti zůstávají v rozsahu:

- uvnitř této komunity platí pravidla komunity
- uvnitř této aplikace platí pravidla aplikace
- ani jedno se automaticky nestává protokolárním zákonem

To je to, co se „žádné globální zákazy“ snaží zachovat.
