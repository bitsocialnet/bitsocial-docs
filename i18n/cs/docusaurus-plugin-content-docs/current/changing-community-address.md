---
title: Změna adresy komunity
description: Co se stane se stávajícími příspěvky a čtenáři, když komunita získá jméno, změní ho nebo se ho vzdá.
---

# Změna adresy komunity

Změna adresy komunity nesmaže její příspěvky. Pokud ale jedno jméno nahradíte jiným, příspěvky napsané pod starým jménem komunity se skryjí. Komunita pak může vypadat prázdná, i když jsou všechny příspěvky stále v její databázi.

Adresa komunity je její jméno, například `cooking.bso`, nebo její veřejný klíč, pokud jméno nemá. Veřejný klíč zůstává stejný bez ohledu na jméno. Změna jména a změna adresy je jedna a tatáž akce.

## Co se stane se stávajícími příspěvky

| Změna                                                     | Příspěvky napsané před změnou                                                                             |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Přidání prvního jména: z veřejného klíče na `cooking.bso` | Zůstanou viditelné                                                                                        |
| Nahrazení jména: z `cooking.bso` na `recipes.bso`         | Příspěvky napsané pod jménem `cooking.bso` se skryjí                                                      |
| Návrat ke starému jménu: z `recipes.bso` na `cooking.bso` | Příspěvky napsané pod jménem `cooking.bso` se vrátí, příspěvky napsané pod jménem `recipes.bso` se skryjí |
| Odebrání jména: z `cooking.bso` na veřejný klíč           | Zůstanou viditelné                                                                                        |

Skryté příspěvky se také přestanou započítávat do počtu odpovědí a statistik komunity. Příspěvky napsané dříve, než komunita měla jakékoli jméno, zůstanou viditelné ve všech případech.

## Proč nové jméno skryje staré příspěvky

Každý příspěvek kryptograficky podepisuje jeho autor a podpis zahrnuje i jméno komunity, pro kterou byl napsán. Když se příspěvek podepsaný pro jedno jméno objeví v komunitě s jiným jménem, aplikace ho odmítnou. Uzel komunity proto takové příspěvky vynechává.

Vlastník nemůže staré příspěvky aktualizovat, protože je mohou podepsat jen jejich autoři. Když komunita žádné jméno nemá, není co porovnávat, a aplikace místo toho kontrolují její veřejný klíč.

## Co se stane se čtenáři

- **Lidé, kteří komunitu otevírají pod starým jménem,** se na nové jméno nepřesunou. Jejich aplikace odmítá aktualizace s novým jménem a na staré jméno nemohou psát příspěvky. Musí komunitu otevřít pod novým jménem nebo pomocí jejího veřejného klíče.
- **Lidé, kteří ji otevírají pomocí veřejného klíče,** se přesunou automaticky.

## Než adresu změníte

1. **Vyberte jméno včas.** Přidat první jméno je bezpečné kdykoli. Jeho nahrazení skryje všechny příspěvky, které pod ním vznikly.
2. **Nejdřív nasměrujte nové jméno na svou komunitu.** Nastavte záznam `bitsocial` daného jména na veřejný klíč komunity. Dokud záznam není správný, nikdo nemůže komunitu pod novým jménem otevřít.
3. **Oznamte novou adresu**, dokud lidé mohou komunitu ještě číst pod tou starou.
4. **Ponechte si staré jméno ve vlastnictví.** Budete ho potřebovat, pokud se k němu budete chtít vrátit, a nikdo jiný ho nebude moci použít pro jinou komunitu.

Změnu lze provést na uzlu, který komunitu hostuje, nebo z účtu s rolí `owner`. Viz [Role a oprávnění v komunitě](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Pokud vaše příspěvky zmizely

Pokud komunita po změně jména vypadá prázdná, můžete příspěvky vrátit dvěma způsoby:

- **Vraťte se ke starému jménu.** Příspěvky napsané pod ním se znovu objeví a příspěvky napsané pod novějším jménem se skryjí.
- **Odeberte komunitě jméno a používejte veřejný klíč.** Příspěvky napsané pod všemi jmény komunity se zobrazí společně. Lidé pak musí komunitu otevírat pomocí jejího veřejného klíče.

## Přechod z `.eth` na `.bso`

Toto je jediná změna adresy, po které se příspěvky mohou smazat. Jména `cooking.eth` a `cooking.bso` se dříve považovala za totéž jméno, ale dnes jsou to dvě samostatná jména, která mohou mít různé vlastníky.

Při prvním spuštění komunity na pkc-js 0.0.169 nebo novějším proběhne jednorázová aktualizace databáze. Ta trvale odstraní příspěvky napsané pro jakékoli jméno `.eth`, které není současným jménem komunity, a s nimi i všechny odpovědi pod nimi.

Jakmile aktualizace úspěšně skončí, uzel svou vlastní zálohu smaže. Chcete-li si kopii těchto příspěvků ponechat, před aktualizací uzel zastavte a databázi komunity si sami zkopírujte.

Aktualizace odstraní také úpravy a moderátorské zásahy provedené pod těmito jmény, včetně zákazů autorů. Poté zákazy zkontrolujte a v případě potřeby je vydejte znovu.

Pozdější změny jména toto odstranění znovu nespustí.

## Technické podrobnosti

Přesná pravidla včetně chybových kódů a způsobu kontroly záznamů najdete v dokumentaci pkc-js v části [jména a adresy](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
