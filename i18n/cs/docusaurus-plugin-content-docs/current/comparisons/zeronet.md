---
title: "Bitsocial a ZeroNet"
description: "Jak se ZeroNet a jeho fórum ZeroTalk liší od sítě Bitsocial ve sdílení obsahu mezi uzly, oprávnění publikovat a ochraně před spamem a co se stane, když se vlastník odpojí."
---

# Bitsocial a ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) umožňuje návštěvníkům webu stahovat jeho soubory od sebe navzájem a poskytovat je dalším návštěvníkům. Na této síti běží fórum [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) s vlákny, odpověďmi a kladnými hlasy podobně jako v aplikaci [Seedit](/apps/seedit/).

V ZeroTalku i v síti Bitsocial mohou čtenáři pomáhat udržet diskusi dostupnou. Co když se uzel vlastníka odpojí? V ZeroTalku mohou autoři, kteří už mají oprávnění, dál publikovat přes jiné uzly. V síti Bitsocial mohou čtenáři dál poskytovat kopie, ale nové odpovědi musejí počkat na uzel komunity.

## Jak funguje ZeroNet

- **Weby.** Adresa webu je odvozena z veřejného klíče. Vlastník podepisuje soubor `content.json` se seznamem souborů webu a jejich kontrolními součty. Uzly před přijetím aktualizace ověřují podpis i kontrolní součty. ZeroNet používá formáty adres a podpisů Bitcoinu, ale weby ani aktualizace do jeho blockchainu neukládá. Viz [časté dotazy k síti ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Hledání uzlů.** Místní klient sítě ZeroNet se trackerů BitTorrentu ptá na uzly, které web sdílejí. Stahuje od nich soubory, poskytuje je dalším návštěvníkům a při aktualizacích webu stahuje změny. Prohlížeč otevře webové rozhraní místního klienta.
- **Více autorů.** Vlastník webu může povolit podepisování souborů v určitých adresářích dalšími klíči. [Pravidla pro uživatelský obsah](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) mohou omezit názvy a velikosti souborů, určit uznávané vydavatele certifikátů a zablokovat konkrétní autory.
- **Příspěvky na fóru.** V aplikaci [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) má každý autor adresář se souborem `data.json`. Když někdo odpoví, jeho klient [zapíše a zveřejní aktualizaci](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Uzly mohou samy ověřit podpis a certifikát autora podle pravidel fóra.

## V čem se liší

### Kdo přijímá odpovědi

![ZeroTalk — Autor → Podepsaný soubor → Uzly ověřují. Bitsocial — Autor → Podepsaná odpověď → Uzel ověřuje.](/img/diagrams/zeronet.svg)

Vlastník fóra ZeroTalk stanoví pravidla předem. Jakmile má autor certifikát od uznávaného vydavatele, nemusí každou odpověď podepisovat vydavatel ani vlastník webu. Uzly, které znají pravidla webu, mohou nový soubor autora přijmout přímo. O změnách samotného webu včetně výběru důvěryhodných vydavatelů dál rozhoduje vlastník.

V síti Bitsocial autor odpověď podepíše a odešle uzlu komunity. Uzel příspěvek zkontroluje, spustí ověřovací postup komunity a rozhodne, zda odpověď zařadí. Ostatní uzly mohou výsledek šířit, ale sdílení obsahu komunity jim nedává právo přijímat za ni příspěvky. Viz [protokol peer-to-peer](/peer-to-peer-protocol/).

### Ochrana před spamem

[Ukázková konfigurace ZeroTalku](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) přijímá certifikáty od `zeroid.bit` a `kxoid.bit` a každému autorovi ve výchozím nastavení přiděluje 20 000 bajtů. Pravidla mohou konkrétnímu autorovi přidělit více místa nebo ho úplně zablokovat. Nováček potřebuje vydavatele, kterému web důvěřuje, i když fórum sdílí mnoho uzlů. Jiné weby sítě ZeroNet mohou mít jiná pravidla.

Uživatelé sítě Bitsocial si mohou místně vygenerovat pár klíčů. Každý provozovatel komunity může před přijetím příspěvku spustit vlastní kód. Komunita může například po novém autorovi požadovat vyřešení testu CAPTCHA a při dalším příspěvku ho nechat test přeskočit. Viz [vlastní ověřovací výzvy proti spamu](/custom-challenges/).

### Co zůstane dostupné

Uzel sítě ZeroNet uchovává místní kopii webu včetně kódu pro jeho zobrazení. Návštěvník může stažené stránky znovu otevřít i bez připojení. Nový návštěvník stále potřebuje dostupný uzel se soubory.

V síti Bitsocial je komunita oddělená od aplikace. [5chan](/apps/5chan/) a Seedit mohou tutéž komunitu zobrazit s různým rozvržením. Pokud se uzel komunity zastaví, mohou ostatní uzly poskytovat poslední zveřejněnou verzi po dobu platnosti jejího podepsaného záznamu. I po vypršení platnosti může čtenář, který zná identifikátor obsahu příspěvku, příspěvek stáhnout, pokud ho některý uzel uchoval. Viz [kde a jak dlouho se uchovávají příspěvky](/content-persistence/).

### Prohlížeč

V běžné konfiguraci sítě ZeroNet běží na zařízení návštěvníka samostatný klient. Aplikace sítě Bitsocial mohou spustit uzel peer-to-peer přímo na kartě prohlížeče. Uživatelé počítačů mohou také pomáhat sdílet obsah komunit, které čtou. Viz [peer-to-peer v prohlížeči](/browser-p2p/).

## Stav projektu

[Poslední commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) ve výchozí větvi původního repozitáře ZeroNet pochází z 25. ledna 2021. Toto srovnání se týká daného klienta a původního příkladu ZeroTalk. Odvozené projekty jako [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) mají vlastní historii vývoje.

## Srovnání

| Otázka                 | ZeroNet a ZeroTalk                                                           | Bitsocial                                                           |
| ---------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Kategorie              | Weby peer-to-peer včetně fór                                                 | Síť komunit peer-to-peer                                            |
| Identita               | Klíče webů a v ZeroTalku certifikované klíče autorů                          | Páry klíčů Ed25519 uživatelů a komunit                              |
| Kde jsou příspěvky     | V souborech autorů, které kopírují uzly sdílející web                        | Na uzlu komunity a uzlech sdílejících její obsah                    |
| Kdo přijímá příspěvky  | Každý uzel ověřuje podepsaná pravidla webu                                   | Uzel komunity                                                       |
| Ochrana před spamem    | Uznávaní vydavatelé, limity souborů a blokování v ZeroTalku                  | Každá komunita volí vlastní ověřovací výzvy                         |
| Uzel vlastníka offline | Autoři s certifikátem mohou dál publikovat přes jiné uzly                    | Uzly mohou poskytovat kopie, ale nové příspěvky čekají              |
| Prohlížeč              | Webové rozhraní místního klienta                                             | Uzel peer-to-peer na kartě prohlížeče                               |
| Hlavní kompromis       | Publikovat lze i bez vlastníka, ale nováčci závisejí na uznávaném vydavateli | Pružné ověření každého příspěvku, ale uzel komunity musí být online |
