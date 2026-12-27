---
title: "Bitsocial a Freenet"
description: "Jak se Freenet a jeho chat River liší od sítě Bitsocial v hostování, moderování a soukromí a kdo může přijímat zprávy, když je zakladatel místnosti offline."
---

# Bitsocial a Freenet

[Freenet](https://freenet.org/) je síť peer-to-peer pro provoz aplikací. V její aplikaci pro skupinový chat [River](https://github.com/freenet/river) má každá místnost vlastníka, členy a pravidla. Uzly sítě Freenet ukládají data místnosti a kontrolují nové zprávy, takže členové mohou pokračovat v hovoru i po odpojení zakladatele. Také v síti Bitsocial může příspěvky komunity sdílet mnoho uzlů, ale nový příspěvek může přijmout jen vlastní uzel komunity. **Bitsocial to tak zavedl, aby každá komunita mohla používat jakoukoli ochranu proti spamu, kterou dokáže naprogramovat.**

![Uzly s aplikací River kontrolují zprávy, i když je vlastník offline. V Bitsocial provádí vlastní kontroly komunity její uzel. Když se odpojí, přidávání příspěvků se pozastaví, ale ostatní uzly dál mohou sdílet kopie.](/img/diagrams/freenet.svg)

Název Freenet používaly dva projekty. Tato stránka se věnuje síti původně zvané Locutus, která v roce 2023 převzala název Freenet. Starší síť pro anonymní publikování pokračuje jako [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Jak funguje Freenet

- **Kontrakty.** Aplikace definuje svá data a pravidla jejich změn v malém programu ve WebAssembly zvaném kontrakt. Uzly ukládající kopie spouštějí stejný kód pro ověřování a slučování aktualizací. Freenet nemá blockchain a změna v jedné místnosti nevyžaduje souhlas zbytku sítě. Viz [jak funguje River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Místnosti.** Každá místnost v aplikaci River má vlastní kontrakt. Obsahuje nastavení podepsaná vlastníkem, seznam členů, zákazy vstupu a omezený počet posledních zpráv. [Kontroly zpráv](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) ověřují každou zprávu pomocí klíče autora. Uživatel má v každé místnosti samostatnou identitu.
- **Vstup.** Členové mohou zvát další lidi. Vlastníci veřejných místností mohou také povolit [otevřený vstup](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Nováček pak může předložit důkaz práce a získat předběžné členství. Pro každou místnost platí limity počtu předběžně přijatých autorů a uchovávaných zpráv.
- **Moderování.** Pozvánky tvoří strom s vlastníkem na vrcholu. Pokud člen pozve známého a ten pozve další dva lidi, první člen může zablokovat kohokoli z těchto tří. River tomu říká [moderování podle stromu pozvánek](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## V čem se liší

### Co se stane, když se hostitel odpojí

Představme si místnost, jejíž zakladatel na víkend vypne notebook. Stávající člen místnosti v aplikaci River může dál posílat zprávy. Dokud uzly místnost uchovávají, mohou samy ověřit podpis člena a uplatnit pravidla místnosti. Změna nastavení vyhrazeného vlastníkovi dál vyžaduje jeho podpis.

V síti Bitsocial může vlastník také nechat notebook vypnutý, pokud provozuje uzel komunity jinde. Pokud se zastaví samotný uzel, komunita přejde do režimu jen pro čtení. Ostatní uzly mohou dál poskytovat poslední zveřejněnou verzi po dobu platnosti jejího podepsaného záznamu. Nemohou záznam obnovit ani přijímat odpovědi. Viz [kde a jak dlouho se uchovávají příspěvky](/content-persistence/).

### Kdo může změnit pravidla publikování

Vlastník místnosti v aplikaci River může měnit nastavení, která kontrakt nabízí, například počet uchovávaných posledních zpráv. Přidání nového způsobu přijímání členů je větší změna. Každý uzel ověřující místnost musí umět prověřit stejné doklady, takže kontrakt musí určovat postup ověření.

Provozovatel komunity Bitsocial může na jejím uzlu změnit [ověřovací výzvu](/custom-challenges/). Například [SpamBlocker](../anti-spam/spamblocker.md) může propustit odpověď bez přerušení konverzace a po člověku, který opakovaně vkládá stejný odkaz, chtít vyřešení testu CAPTCHA. Služba může měnit způsob odhalování spamu, aniž by každý uzel musel umět vypočítat skóre rizika.

**Proč se při odpojení uzlu pozastaví přidávání příspěvků?** Jiný uzel dokáže ověřit podpis včerejšího příspěvku. Nedokáže rozhodnout, zda dnešní odpověď projde neveřejnou kontrolou spamu. Aplikace na síti Freenet by mohla vyžadovat podepsaný souhlas některé služby, ale i ta by pak při každém novém schválení musela být online.

Komunity Bitsocial tak mohou držet krok s Web2, i když se taktika šiřitelů spamu mění. Každý provozovatel může zdokonalovat kontroly a usnadňovat přispívání poctivým autorům bez aktualizace protokolu.

### Kdo rozhoduje o tom, které odpovědi se zobrazí na vašem profilu?

V aplikaci River mohou uzly ověřit, zda zpráva člena splňuje pravidla místnosti. Na Bitsocial může být komunitou i profil jediného člověka. Podle návrhu [BSIP-14](https://bsips.bitsocial.net/bsip-14/) si při povolení odpovědí na profilu sami zvolíte, jaké kontroly se použijí. Uzel vašeho profilu může přijímat odpovědi, i když máte vypnutý telefon. Pokud se uzel odpojí, nikdo nemůže přidat odpověď.

### Členství a soukromí

Zprávy ve veřejné místnosti aplikace River může číst každý, kdo zná její adresu. Psaní vyžaduje přijetí do místnosti. V soukromé místnosti River šifruje zprávy, název místnosti a přezdívky členů. Uzly, které místnost ukládají, stále vidí počet členů, kdo koho pozval a přibližnou dobu odeslání zpráv. Viz [model soukromí aplikace River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Komunity sítě Bitsocial jsou veřejné. Čtenář se může v aplikaci přihlásit k odběru bez zápisu na seznam členů a autor může hned zkusit publikovat. I komunita, která dovoluje přispívat jen autorům ze seznamu povolených, zveřejňuje přijaté příspěvky pro všechny. Vlastník přiděluje [role moderátorů](/local-moderation/) nezávisle na tom, kdo koho do komunity přivedl.

### Prohlížeč

Webové rozhraní aplikace River se může připojit k [místnímu uzlu sítě Freenet](https://freenet.org/quickstart/). [Hostovaná ukázka](https://freenet.org/try/) se obejde bez instalace díky uzlu provozovanému týmem Freenetu. Provozovatel v takovém případě hostuje i relaci uživatele.

Aplikace sítě Bitsocial může spustit uzel na běžné kartě prohlížeče. Může stahovat příspěvky od jiných uzlů a publikovat přímo do komunity přes pubsub. Viz [peer-to-peer v prohlížeči](/browser-p2p/).

## Srovnání

| Otázka                  | Freenet a River                                                                         | Bitsocial                                                                |
| ----------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Kategorie               | Platforma pro aplikace peer-to-peer se skupinovým chatem                                | Síť komunit peer-to-peer                                                 |
| Identita                | Samostatný klíč člena pro každou místnost aplikace River                                | Páry klíčů uživatelů použitelné napříč komunitami                        |
| Kde jsou příspěvky      | Poslední zprávy v datech místnosti kopírovaných uzly sítě Freenet                       | Na uzlu komunity a uzlech sdílejících její obsah                         |
| Kdo přijímá aktualizace | Uzly spouštějící kontrakt místnosti                                                     | Uzel komunity                                                            |
| Zakladatel offline      | Členové mohou dál chatovat, dokud uzly hostují místnost                                 | Publikovat lze, dokud je uzel komunity online                            |
| Ochrana před spamem     | Pozvánky nebo důkaz práce a limity pro předběžně přijaté členy                          | Každá komunita volí vlastní ověřovací výzvy                              |
| Moderování              | Členové mohou blokovat kohokoli ve své větvi stromu pozvánek                            | Vlastníci přidělují role moderátorů                                      |
| Soukromí                | Veřejné místnosti a šifrované soukromé místnosti                                        | Veřejné komunity                                                         |
| Prohlížeč               | Webové rozhraní připojené k místnímu či hostovanému uzlu                                | Uzel peer-to-peer na kartě prohlížeče                                    |
| Hlavní kompromis        | Místnost nepotřebuje vyhrazeného hostitele, ale uzly musejí umět ověřit stejná pravidla | Vlastní kontrola každého příspěvku, ale komunita potřebuje dostupný uzel |
