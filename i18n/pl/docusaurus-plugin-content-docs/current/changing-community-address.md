---
title: Zmiana adresu społeczności
description: Co dzieje się z istniejącymi postami i czytelnikami, gdy społeczność otrzymuje nazwę, zmienia ją lub z niej rezygnuje.
---

# Zmiana adresu społeczności

Zmiana adresu społeczności nie usuwa jej postów. Jeśli jednak zastąpisz jedną nazwę inną, posty napisane pod starą nazwą społeczności zostaną ukryte. Społeczność może więc wyglądać na pustą, mimo że wszystkie posty nadal są w jej bazie danych.

Adresem społeczności jest jej nazwa, na przykład `cooking.bso`, albo jej klucz publiczny, jeśli nie ma nazwy. Klucz publiczny pozostaje taki sam bez względu na nazwę. Zmiana nazwy i zmiana adresu to ta sama czynność.

## Co dzieje się z istniejącymi postami

| Zmiana                                                         | Posty napisane przed zmianą                                                                             |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Dodanie pierwszej nazwy: z klucza publicznego na `cooking.bso` | Pozostają widoczne                                                                                      |
| Zastąpienie nazwy: z `cooking.bso` na `recipes.bso`            | Posty napisane pod nazwą `cooking.bso` zostają ukryte                                                   |
| Powrót do starej nazwy: z `recipes.bso` na `cooking.bso`       | Posty napisane pod nazwą `cooking.bso` wracają, a posty napisane pod nazwą `recipes.bso` zostają ukryte |
| Rezygnacja z nazwy: z `cooking.bso` na klucz publiczny         | Pozostają widoczne                                                                                      |

Ukryte posty przestają też być uwzględniane w liczbie odpowiedzi i statystykach społeczności. Posty napisane, zanim społeczność miała jakąkolwiek nazwę, pozostają widoczne w każdym przypadku.

## Dlaczego nowa nazwa ukrywa stare posty

Każdy post jest podpisany kryptograficznie przez autora, a podpis obejmuje nazwę społeczności, dla której post powstał. Aplikacje odrzucają post podpisany dla jednej nazwy, gdy pojawia się w społeczności o innej nazwie. Dlatego węzeł społeczności pomija takie posty.

Właściciel nie może zaktualizować starych postów, bo podpisać je mogą tylko ich autorzy. Gdy społeczność nie ma nazwy, nie ma czego porównywać, więc aplikacje sprawdzają zamiast tego jej klucz publiczny.

## Co dzieje się z czytelnikami

- **Osoby, które otwierają społeczność pod starą nazwą,** nie zostają przeniesione pod nową. Ich aplikacja odrzuca aktualizacje z nową nazwą, a pod starą nazwą nie mogą publikować postów. Muszą otworzyć społeczność za pomocą nowej nazwy lub klucza publicznego.
- **Osoby, które otwierają ją za pomocą klucza publicznego,** zostają przeniesione automatycznie.

## Zanim zmienisz adres

1. **Wybierz nazwę wcześnie.** Pierwszą nazwę można bezpiecznie dodać w dowolnej chwili. Jej zastąpienie ukrywa wszystkie posty, które pod nią powstały.
2. **Najpierw skieruj nową nazwę na swoją społeczność.** Ustaw rekord `bitsocial` tej nazwy na klucz publiczny społeczności. Dopóki rekord nie jest poprawny, nikt nie otworzy społeczności pod nową nazwą.
3. **Ogłoś nowy adres**, póki można jeszcze czytać społeczność pod starym.
4. **Zachowaj starą nazwę na własność.** Będzie potrzebna, jeśli zechcesz do niej wrócić, a nikt inny nie użyje jej dla innej społeczności.

Zmiany można dokonać na węźle, który hostuje społeczność, lub z konta z rolą `owner`. Zobacz [Role i uprawnienia w społeczności](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Jeśli Twoje posty zniknęły

Jeśli po zmianie nazwy społeczność wygląda na pustą, możesz przywrócić posty na dwa sposoby:

- **Wróć do starej nazwy.** Posty napisane pod nią pojawią się ponownie, a posty napisane pod nowszą nazwą zostaną ukryte.
- **Zrezygnuj z nazwy i używaj klucza publicznego.** Posty napisane pod wszystkimi nazwami społeczności będą widoczne razem. Trzeba wtedy otwierać społeczność za pomocą jej klucza publicznego.

## Przejście z `.eth` na `.bso`

To jedyna zmiana adresu, która może doprowadzić do usunięcia postów. Nazwy `cooking.eth` i `cooking.bso` były kiedyś traktowane jako ta sama nazwa, ale teraz są to osobne nazwy, które mogą mieć różnych właścicieli.

Gdy społeczność po raz pierwszy uruchamia się na pkc-js 0.0.169 lub nowszym, wykonywana jest jednorazowa aktualizacja bazy danych. Trwale usuwa ona posty napisane dla każdej nazwy `.eth`, która nie jest obecną nazwą społeczności, wraz ze wszystkimi odpowiedziami pod nimi.

Węzeł usuwa własną kopię zapasową, gdy tylko aktualizacja się powiedzie. Aby zachować kopię tych postów, przed aktualizacją zatrzymaj węzeł i samodzielnie skopiuj bazę danych społeczności.

Aktualizacja usuwa też edycje i działania moderacyjne wykonane pod tymi nazwami, w tym blokady autorów. Sprawdź potem swoje blokady i w razie potrzeby nałóż je ponownie.

Późniejsze zmiany nazwy nie uruchamiają tego usuwania ponownie.

## Informacje techniczne

Dokładne zasady, w tym kody błędów i sposób sprawdzania rekordów, znajdziesz w dokumentacji pkc-js w części [nazwy i adresy](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
