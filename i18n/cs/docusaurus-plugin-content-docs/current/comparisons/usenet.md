---
title: "Bitsocial a Usenet"
description: "Jak se diskusní skupiny Usenetu liší od komunit sítě Bitsocial při zakládání skupiny, moderování odpovědí a udržování dostupnosti diskusí při výpadku serveru."
---

# Bitsocial a Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) je veřejná diskusní síť členěná do tematických diskusních skupin. Dva lidé mohou číst stejné vlákno a odpovídat si přes různé servery Usenetu. V aplikaci pro síť Bitsocial, jako je [Seedit](/apps/seedit/), mohou čtenáři také získávat kopie vlákna z různých uzlů.

Rozdíl se projeví, když někdo odpoví. V nemoderované diskusní skupině může nové příspěvky přijímat nezávisle na sobě několik serverů. V síti Bitsocial míří každá odpověď ke schválení na vlastní uzel komunity.

## Jak funguje Usenet

- **Diskusní skupiny.** Čtenář se připojí k serveru Usenetu a uvidí skupiny, které server nabízí. Čtečky diskusních skupin a servery si pomocí protokolu [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) vyměňují příspěvky zvané články.
- **Vlákna.** Každý článek má jedinečný identifikátor `Message-ID`. Odpověď uvádí identifikátory předchozích článků v [hlavičce `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10), takže čtečky mohou sestavit celé vlákno.
- **Šíření.** Servery [předávají články](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) dalším serverům, které o dané skupiny mají zájem. Server může stejný článek dostat několika cestami a podle identifikátoru vyřadit duplikáty.
- **Moderování.** V moderované skupině se příspěvky před rozesláním předkládají [moderátorovi](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) ke schválení. Servery mohou články filtrovat i místně, a to i v nemoderovaných skupinách.

## V čem se liší

### Založení skupiny

Řekněme, že chcete založit skupinu o opravách starých rádií. Můžete ji přidat na vlastní server Usenetu. [Řídicí zpráva `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) požádá ostatní servery, aby ji také vytvořily. Každý provozovatel [sám rozhodne, zda žádosti vyhoví](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Čtenáři, jejichž server skupinu nezařadí, se k ní musejí dostat jinak.

V síti Bitsocial vytvoříte [pár klíčů komunity](/identity-and-ownership/), spustíte uzel komunity a zveřejníte její adresu. Čtenáři ji mohou otevřít přímo, i když ji žádná aplikace neuvádí v [adresáři](/directories/).

### Kdo může zastavit spam

![Nemoderovaná skupina — A ukáže reklamu, B ji skryje. Bitsocial — Uzel odmítne reklamu, A bez reklamy, B bez reklamy.](/img/diagrams/usenet.svg)

Když jeden server Usenetu odfiltruje reklamu na obchod s rádii, čtenáři na jiném serveru ji mohou stále vidět. V moderované skupině může moderátor reklamu odmítnout, ještě než se začne šířit.

Komunita sítě Bitsocial může pro každou odpověď použít [ověřovací výzvu](/custom-challenges/), například test CAPTCHA pro nové autory. Pokud uzel odpověď odmítne, nikdy se nestane součástí vlákna komunity. [Moderátoři](/local-moderation/) mohou příspěvky odstraňovat i dodatečně.

### Když se server odpojí

Pokud váš poskytovatel přístupu k Usenetu ukončí provoz, můžete dál přispívat přes jiný server, který danou skupinu nabízí a umožňuje publikování. Ve starších vláknech mohou některé články chybět. Servery mohou pro stejnou skupinu nastavit různou [dobu uchovávání článků](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html).

Pokud se odpojí uzel komunity v síti Bitsocial, celá komunita přejde do režimu jen pro čtení. Ostatní uzly mohou [dál poskytovat nejnovější verzi](/content-persistence/), dokud platí její podepsaný záznam. Vlastník může uzel znovu spustit na jiném počítači se stejným klíčem a daty.

## Srovnání

| Otázka               | Usenet                                                                  | Bitsocial                                                                 |
| -------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Kategorie            | Veřejné diskusní skupiny na propojených serverech Usenetu               | Síť komunit peer-to-peer                                                  |
| Identita skupiny     | Stejný název na různých serverech                                       | Pár klíčů komunity                                                        |
| Jak najít skupinu    | Skupiny nabízené serverem čtenáře                                       | Přímé adresy a adresáře v aplikacích                                      |
| Kde jsou příspěvky   | Kopie na zapojených serverech                                           | Na uzlu komunity a uzlech sdílejících její obsah                          |
| Kdo přijímá odpovědi | Servery umožňující publikování, v moderovaných skupinách po schválení   | Uzel komunity                                                             |
| Ochrana před spamem  | Filtry serverů a volitelné moderování skupin                            | Každá komunita volí vlastní ověřovací výzvy                               |
| Výpadky              | Čtenáři mohou přejít na jiný server, který skupinu nabízí               | Nové příspěvky čekají na uzel komunity                                    |
| Hlavní kompromis     | Více možností publikování, ale servery mohou zobrazovat různou historii | Jednotná pravidla publikování, ale jeden konkrétní uzel musí být dostupný |
