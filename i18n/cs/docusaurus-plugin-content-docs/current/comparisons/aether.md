---
title: "Bitsocial a Aether"
description: "Jak se diskusní fóra peer-to-peer v aplikaci Aether liší od sítě Bitsocial ve volbě moderátorů, místním filtrování, důkazu práce a době dostupnosti příspěvků."
---

# Bitsocial a Aether

[Aether](https://getaether.net/) je diskusní aplikace peer-to-peer s tematickými fóry, vlákny a hlasováním. Stejně jako [Seedit](/apps/seedit/) umožňuje založit komunitu bez žádosti o prostor u provozovatele platformy.

Rozhodnutí moderátora má v každém systému jiný význam. V aplikaci Aether mohou mít dva lidé stejnou kopii vlákna a neshodnout se na tom, které odpovědi skrýt. V síti Bitsocial rozhoduje uzel komunity už o tom, které odpovědi se do vlákna vůbec dostanou.

## Jak funguje Aether

- **Replikace.** Uzly aplikace Aether se snaží uchovávat kopii nejnovějších textů z celé sítě včetně příspěvků z fór, která čtenář nikdy neotevřel. Při spojení si vymění změny. Ze sdílených dat si každý klient vytváří vlastní přehled fór a vláken. Viz [technický přehled aplikace Aether](https://getaether.net/docs/tech/).
- **Identita a spam.** Uživatelé své příspěvky podepisují pomocí páru klíčů. Každá změna včetně hlasu obsahuje také důkaz práce založený na systému Hashcash. Jeho vytvoření stojí odesílatele výpočetní čas a uzly důkaz před přijetím změny ověřují.
- **Uchovávání dat.** Klient uchovává síťovou i místní historii [standardně 180 dní](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Jakmile uzel narazí na časový nebo prostorový limit, začne odstraňovat obsah s nejstarší poslední aktivitou.
- **Moderování.** Zakladatel fóra může jmenovat moderátory. Jejich zásahy se zaznamenávají do veřejného protokolu a čtenář může konkrétního moderátora místně vypnout. V [modelu moderování](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) aplikace Aether mají volby čtenáře přednost před výchozím nastavením fóra.

## V čem se liší

### Co se stane, když moderátor odstraní odpověď

![Aether — Čtenář volí (A vidí odpověď, B ji skryje). Bitsocial — Smazání schváleno (A vidí smazání, B vidí smazání).](/img/diagrams/aether.svg)

Představme si, že moderátor odstraní odpověď, protože nesouvisí s tématem. Aether šíří záznam o zásahu spolu s diskusí. Čtenáři, který moderátorovi důvěřuje, se odpověď skryje. Kdo si moderátora vypnul, odpověď ve své kopii stále vidí. Oba mohou zůstat na stejném fóru.

V síti Bitsocial ověří uzel komunity podepsaný požadavek moderátora podle rolí, které přidělil vlastník. Pokud odstranění schválí, komunita zveřejní změnu pro všechny. Kdo si původní odpověď uložil, může mít stále kopii. Každá aplikace může navíc zobrazený obsah filtrovat. Viz [místní moderování](/local-moderation/).

### Kdo vybírá moderátory

[Pravidla voleb](https://getaether.net/docs/faq/voting_and_elections/) v aplikaci Aether popisují průběžné hlasování. Přispěvatelé mohou hlasovat pro přidání či odvolání moderátora. Veřejné hlasy platí šest měsíců a výsledek určuje výchozí nastavení pro čtenáře, kteří se sami nerozhodli. [Karta voleb ve zveřejněném zdrojovém kódu klienta](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) stále zobrazuje jen zástupný obsah. Časté dotazy popisují plánovaný průběh voleb, ale tato verze karty hlasovat neumožňuje.

V síti Bitsocial vybírá moderátory konkrétní komunity její vlastník. Dvě komunity s různými týmy moderátorů mohou soutěžit o stejné téma v [adresáři](/directories/) aplikace. Pokud cestu `/s/funny` v aplikaci Seedit získá jiná komunita, noví návštěvníci zamíří do ní. Původní komunitě zůstanou moderátoři, příspěvky i adresa.

### Kde se zastavuje spam

Aether zdražuje hromadné publikování tím, že vyžaduje práci při každé změně. Jakmile příspěvek projde kontrolami sítě, mohou ho uzly kopírovat, i když ho jejich čtenáři skryjí. V síti Bitsocial může každá komunita před zařazením příspěvku do svého přehledu použít jinou [ověřovací výzvu](/custom-challenges/). Jedna může požadovat test CAPTCHA a jiná ověřit seznam povolených autorů. Zamítnuté příspěvky se do zveřejněných dat komunity nedostanou.

### Co musí každý čtenář ukládat

Díky rozsáhlé replikaci v aplikaci Aether může čtenář otevřít další fórum z dat, která už má na disku. Nová instalace ale musí stáhnout i změny, které dalece přesahují čtenářovy odběry.

Klient sítě Bitsocial stahuje komunity a vlákna, která čtenář otevře. Poskytuje je uzel komunity a další uzly sdílející obsah. Komunity si samy určují pravidla uchovávání dat, takže obrázkové fórum s krátkodobými příspěvky i fórum s mnohaletou historií mohou používat stejný protokol. Nové příspěvky vyžadují dostupný uzel komunity. Viz [kde a jak dlouho se uchovávají příspěvky](/content-persistence/).

## Stav projektu

Poslední položkou v [přehledu změn desktopové aplikace](https://getaether.net/docs/changelog/) Aether je `2.0.0.dev.15` z listopadu 2020. [Poslední commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) ve výchozí větvi původního klienta pochází z července 2021. Není známo, kolik uzlů si stále vyměňuje příspěvky.

## Srovnání

| Otázka              | Aether                                                                    | Bitsocial                                                                   |
| ------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Kategorie           | Diskusní aplikace peer-to-peer                                            | Síť komunit peer-to-peer                                                    |
| Identita            | Páry klíčů uživatelů                                                      | Páry klíčů Ed25519 uživatelů a komunit                                      |
| Co uzel uchovává    | Nejnovější texty napříč fóry                                              | Obsah komunit, které čte nebo sdílí                                         |
| Publikování         | Uzly si přímo vyměňují podepsané změny                                    | Uzel komunity přijímá či odmítá každý příspěvek                             |
| Ochrana před spamem | Důkaz práce u každé změny                                                 | Ověřovací výzvy podle volby komunity                                        |
| Moderování          | Veřejné zásahy, které mohou čtenáři místně ignorovat                      | Vlastníci přidělují role a uzel komunity provádí rozhodnutí                 |
| Uchovávání dat      | Standardně 180 dní s ohledem na místní limity                             | Každá komunita určuje vlastní pravidla                                      |
| Prohlížeč           | Desktopový klient se zabudovaným uzlem                                    | Uzel peer-to-peer na kartě prohlížeče                                       |
| Hlavní kompromis    | Čtenáři si vybírají moderátory, ale uzly kopírují i nesouvisející diskuse | Čtenáři stahují data výběrově, ale nové příspěvky závisejí na uzlu komunity |
