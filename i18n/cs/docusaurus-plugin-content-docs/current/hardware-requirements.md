---
title: Hardwarové požadavky
description: "Co potřebuje plný uzel Bitsocial od profilu či několika fór na Raspberry Pi po komunitu s milionem komentářů."
---

# Hardwarové požadavky

Plný uzel Bitsocial tvoří démon [Kubo](https://github.com/ipfs/kubo) (IPFS) a proces Node.js zajišťující protokol. Oba spouští [`bitsocial-cli`](/developer-tools/cli/) i desktopové aplikace [5chan](/apps/5chan/) a [Seedit](/apps/seedit/), ať uzel hostuje jediný profil, několik fór nebo velkou komunitu.

Nároky jsou mnohem nižší než u běžného uzlu IPFS. Obsah je jen textový, uzel ukládá jen vlastní komunity a ostatní uzly hledá přes HTTP trackery místo DHT sítě IPFS.

## Rychlý přehled

| Obsah uzlu                                                     | RAM   | CPU              | Úložiště                                | Příklady                                           |
| -------------------------------------------------------------- | ----- | ---------------- | --------------------------------------- | -------------------------------------------------- |
| [Profil](#profiles-and-desktop-apps) či několik malých komunit | 2 GB  | 2 jádra, 64 bitů | 16 GB, nejlépe SSD                      | Raspberry Pi 4 nebo 5 (alespoň 2 GB), nejmenší VPS |
| Desítky fór či komunita s desítkami tisíc komentářů            | 4 GB  | 4 jádra          | 64 GB SSD                               | Raspberry Pi 5 (4 nebo 8 GB) s SSD, malý VPS       |
| Komunita se stovkami tisíc až milionem komentářů               | 16 GB | alespoň 4 jádra  | NVMe SSD, asi 20 GB na milion komentářů | Stolní počítač, mini PC či střední VPS             |

[Desktopové aplikace](#profiles-and-desktop-apps) spouštějí stejný uzel, takže tabulka platí i pro jejich komunity. Jde o doporučení vycházející z měření níže s rezervou na systém a nejnáročnější okamžik, první publikování po restartu. Nejde o pevné limity.

## Proč má nižší nároky než běžný uzel IPFS

README Kubo doporučuje alespoň 6 GB RAM a 2 jádra CPU. Značnou část potřebuje Amino DHT na směrovací tabulku a opakované ohlašování všech uložených bloků (podle Kubo asi 1 GiB RAM na 20 milionů položek). Bitsocial DHT vůbec nepoužívá.

- **Trackery místo DHT.** Vlastní směrování Kubo posílá dotazy i oznámení o obsahu pouze HTTP trackerům (výchozí sada `bitsocial-cli` má šest). Záznamy komunit putují přes pubsub. Odpadá tabulka DHT i plošné obnovování záznamů v DHT. Trackery drží oznámení 24 hodin, proto uzel nabízený obsah ohlašuje znovu. Viz [protokol peer-to-peer](/peer-to-peer-protocol/).
- **Pouze text.** Příspěvek je podepsaný text do 40 KB. Obrázky a videa jsou odkazy jinam, uzel média neukládá ani neposkytuje.
- **Jen vlastní komunity.** Uzel uchovává jen hostované komunity. O stáří uchovávaných příspěvků rozhodují [pravidla komunity](/content-persistence/).
- **Úklid.** Aktualizace přepíše stránky komunity a `bitsocial-cli` každou hodinu spouští úklid Kubo, který odstraní staré stránky.

## Naměřené hodnoty

Zdrojem je hlavní uzel týmu Bitsocial a test velkého fóra v [knihovně protokolu](https://github.com/pkcprotocol/pkc-js) používané všemi uzly (pkc-js). Raspberry Pi zatím přímo testováno nebylo, odhady vycházejí ze spotřeby paměti a disku.

| Uzel                                                        | Paměť Node.js                | Paměť Kubo     | Disk                                                 |
| ----------------------------------------------------------- | ---------------------------- | -------------- | ---------------------------------------------------- |
| Hlavní, 75 komunit, tři dny po restartu                     | asi 630 MB a 115 MB ve swapu | asi 205 MB     | neměřeno                                             |
| Test, 2 000 vláken, 62 298 komentářů, první publikování     | maximum 1,66 GB              | maximum 210 MB | neměřeno                                             |
| Test, 33 000 vláken, 1 020 719 komentářů, první publikování | maximum 6,4 GB               | maximum 914 MB | SQLite 1,9 GB, úložiště Kubo před úklidem až 15,5 GB |

![Maximální spotřeba paměti při prvním publikování 62 298 a 1 020 719 komentářů vzrostla u Node.js z 1,66 na 6,4 GB a u Kubo z 210 na 914 MB.](/img/diagrams/hardware-requirements.svg)

V říjnu 2026 s Kubo 0.43.1 a Node.js 22 trval první cyklus při 62 298 komentářích 19,7 sekundy a další 3,7 sekundy. U milionu to bylo 18,9 minuty a asi 5 minut. Po spuštění uzel znovu přidá do Kubo všechny komentáře a obnoví všechny stránky. Proto je první cyklus nejnáročnější, pak spotřeba paměti klesne.

## CPU

Malým uzlům stačí dvě 64bitová jádra, Kubo a Node.js pracují souběžně. Rychlejší CPU hlavně zkrátí cyklus publikování, tedy čekání čtenářů na nový příspěvek. Při milionu komentářů trval cyklus minuty, proto zvolte stolní počítač, mini PC nebo VPS místo Raspberry Pi.

## Úložiště

Spotřeba roste s počtem komentářů. **SQLite** má pro každou komunitu databázi s asi 2 KB na komentář. **Kubo** ukládá komentáře, aktuální stránky a do dalšího hodinového úklidu i předchozí stránky. Počítejte asi s 20 GB na milion komentářů včetně špiček. Fórum mazající stará vlákna (5chan standardně po 48 hodinách) zůstane malé i při velkém provozu.

Použijte SSD. SQLite a Kubo neustále zapisují. Malé náhodné zápisy jsou na microSD pomalé a opotřebovávají kartu. K Raspberry Pi připojte SSD přes USB 3 nebo z něj spouštějte systém. Pi 5 podporuje i NVMe HAT.

## Síť a dostupnost

- **Přenos.** Stačí trvalé širokopásmové připojení. Přenáší se text, podepsané příspěvky, hlasy a stránky příspěvků. Odesílání je důležitější než stahování, protože čtenáři stahují stránky z vašeho uzlu. S růstem komunity zátěž sdílejí čtenáři a [seedeři](/content-persistence/#who-keeps-posts-online).
- **Provoz.** Jen online uzel odpovídá na výzvy a přijímá nové příspěvky. Použijte stále zapnutý počítač.
- **Dosažitelnost.** Pomocí `bitsocial reachability status` (`bitsocial-cli` od 0.19.123) ověřte přístup desktopových uzlů a prohlížečů. Příkaz `bitsocial reachability setup` za směrovačem přesměruje porty přes UPnP a získá důvěryhodný certifikát pro prohlížeče. Přístup za domácími směrovači usnadňují i seedeři.

## Operační systém

- 64bitový Linux, macOS nebo Windows. Na Raspberry Pi použijte 64bitový Raspberry Pi OS.
- Instalace `bitsocial-cli` přes npm vyžaduje [podporovanou verzi Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). Obraz Dockeru podporuje `linux/amd64` a `linux/arm64`. Viz [Bitsocial CLI](/developer-tools/cli/).

## Profily a desktopové aplikace {#profiles-and-desktop-apps}

- **Profily.** Podle návrhu [BSIP-14](https://bsips.bitsocial.net/bsip-14/) je profil běžná komunita, kam píše jen její autor. Je to nejmenší možná zátěž, takže stačí první řádek tabulky. Přechod z hostovaného RPC na vlastní profilový uzel na Raspberry Pi je [cesta k nezávislosti](/flagship-bitsocial-app/#non-custodial-rpc), se kterou Bitsocial počítá.
- **Desktopové aplikace.** 5chan a Seedit obsahují Kubo a spouštějí týž uzel se stejným směrováním přes trackery. Za běhu sdílejí otevřené komunity a kvůli oknu potřebují trochu více paměti než `bitsocial-cli`. Hostovaná komunita je online jen při otevřené aplikaci. Pokud na ní ostatní závisejí, použijte `bitsocial-cli` na trvale zapnutém počítači.
