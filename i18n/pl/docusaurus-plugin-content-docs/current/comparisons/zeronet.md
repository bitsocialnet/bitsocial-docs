---
title: "Bitsocial i ZeroNet"
description: "Porównanie sieci ZeroNet i opartego na niej forum ZeroTalk z Bitsocial pod kątem udostępniania treści przez węzły, uprawnień do publikowania, zwalczania spamu i skutków wyłączenia węzła właściciela."
---

# Bitsocial i ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) pozwala odwiedzającym witrynę pobierać jej pliki od siebie nawzajem i udostępniać je kolejnym osobom. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) to forum oparte na tej sieci. Podobnie jak w [Seedit](/apps/seedit/) są tu wątki, odpowiedzi i głosy za.

Zarówno w ZeroTalk, jak i w Bitsocial czytelnicy mogą pomagać w utrzymaniu dostępu do dyskusji. Co się stanie, gdy węzeł właściciela się wyłączy? W ZeroTalk autorzy z uprawnieniami mogą nadal publikować za pośrednictwem innych węzłów. W Bitsocial czytelnicy nadal mogą udostępniać kopie, ale nowe odpowiedzi muszą poczekać na powrót węzła społeczności.

## Jak działa ZeroNet

- **Witryny.** Adres witryny powstaje na podstawie klucza publicznego. Właściciel podpisuje plik `content.json` z listą plików witryny i ich skrótami. Przed przyjęciem aktualizacji węzły sprawdzają podpis i skróty. ZeroNet używa formatów adresów i podpisów Bitcoina, ale nie zapisuje witryn ani aktualizacji w jego łańcuchu bloków. Zobacz [FAQ ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Wyszukiwanie węzłów.** Lokalny klient ZeroNet pyta trackery BitTorrent o węzły udostępniające witrynę. Pobiera od nich pliki, udostępnia je innym odwiedzającym i pobiera zmiany w miarę aktualizowania witryny. Przeglądarka otwiera interfejs WWW lokalnego klienta.
- **Wielu autorów.** Właściciel witryny może zezwolić na podpisywanie plików w określonych katalogach innymi kluczami. [Reguły dotyczące treści użytkowników](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) mogą ograniczać nazwy i rozmiary plików, określać akceptowanych wystawców certyfikatów i blokować poszczególnych autorów.
- **Wpisy na forum.** W [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) każdy autor ma katalog z plikiem `data.json`. Gdy ktoś odpowiada, jego klient [zapisuje i publikuje aktualizację](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Węzły mogą samodzielnie sprawdzić podpis i certyfikat autora zgodnie z regułami forum.

## Różnice

### Kto przyjmuje odpowiedź

![ZeroTalk — Autor → Podpisany plik → Węzły weryfikują. Bitsocial — Autor → Podpisana odpowiedź → Węzeł weryfikuje.](/img/diagrams/zeronet.svg)

Właściciel forum ZeroTalk z góry ustala reguły. Gdy autor ma już certyfikat od akceptowanego wystawcy, ani wystawca, ani właściciel witryny nie muszą podpisywać każdej odpowiedzi. Węzły znające reguły witryny mogą bezpośrednio przyjąć nowy plik autora. Właściciel nadal kontroluje zmiany w samej witrynie, w tym wybór zaufanych wystawców.

W Bitsocial autor podpisuje odpowiedź i wysyła ją do węzła społeczności. Węzeł sprawdza publikację, uruchamia mechanizm weryfikacji społeczności i decyduje, czy uwzględnić odpowiedź. Inne węzły mogą rozpowszechniać wynik, ale samo udostępnianie treści społeczności nie uprawnia ich do przyjmowania wpisów w jej imieniu. Zobacz [Protokół peer-to-peer](/peer-to-peer-protocol/).

### Ochrona przed spamem

[Przykładowa konfiguracja ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) akceptuje certyfikaty od `zeroid.bit` i `kxoid.bit` i domyślnie przydziela każdemu autorowi 20 000 bajtów. Reguły mogą przyznać wybranemu autorowi więcej miejsca lub całkowicie go zablokować. Nowy użytkownik potrzebuje wystawcy, któremu witryna ufa, nawet gdy forum udostępnia wiele węzłów. Inne witryny ZeroNet mogą stosować inne reguły.

Użytkownicy Bitsocial mogą lokalnie wygenerować parę kluczy. Każdy operator społeczności może uruchomić własny kod przed przyjęciem wpisu. Na przykład społeczność może poprosić osobę publikującą po raz pierwszy o rozwiązanie testu CAPTCHA, a powracającym autorom pozwolić go pominąć. Zobacz [Własne mechanizmy weryfikacji antyspamowej](/custom-challenges/).

### Co pozostaje dostępne

Węzeł ZeroNet przechowuje lokalną kopię witryny wraz z kodem, który ją wyświetla. Odwiedzający może ponownie otworzyć pobrane strony bez połączenia z siecią. Nowa osoba nadal potrzebuje dostępnego węzła z plikami.

W Bitsocial społeczność i aplikacja są od siebie niezależne. [5chan](/apps/5chan/) i Seedit mogą wyświetlać tę samą społeczność w różnych układach. Jeśli węzeł społeczności przestanie działać, inne węzły mogą udostępniać ostatnią opublikowaną wersję, dopóki jej podpisany rekord jest ważny. Po jego wygaśnięciu czytelnik znający identyfikator treści wpisu nadal może go pobrać, o ile jakiś węzeł go zachował. Zobacz [Gdzie i jak długo przechowywane są wpisy](/content-persistence/).

### Przeglądarka

W typowej konfiguracji ZeroNet na urządzeniu odwiedzającego działa osobny klient. Aplikacje Bitsocial mogą uruchomić węzeł peer-to-peer w karcie przeglądarki. Użytkownicy komputerów mogą też pomagać w udostępnianiu treści społeczności, które czytają. Zobacz [Peer-to-peer w przeglądarce](/browser-p2p/).

## Stan projektu

[Ostatni commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) w domyślnej gałęzi oryginalnego repozytorium ZeroNet pochodzi z 25 stycznia 2021 r. Porównanie dotyczy tego klienta i pierwotnego przykładu ZeroTalk. Forki takie jak [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) mają własną historię rozwoju.

## Porównanie

| Kwestia                   | ZeroNet i ZeroTalk                                                                                  | Bitsocial                                                                    |
| ------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Kategoria                 | Witryny peer-to-peer, w tym fora                                                                    | Sieć społeczności peer-to-peer                                               |
| Tożsamość                 | Klucze witryn, a w ZeroTalk także certyfikowane klucze autorów                                      | Pary kluczy Ed25519 użytkowników i społeczności                              |
| Gdzie są wpisy            | W plikach autorów kopiowanych przez węzły udostępniające witrynę                                    | Na węźle społeczności i węzłach udostępniających jej treści                  |
| Kto przyjmuje wpisy       | Każdy węzeł sprawdza podpisane reguły witryny                                                       | Węzeł społeczności                                                           |
| Ochrona przed spamem      | Akceptowani wystawcy, limity plików i blokady w ZeroTalk                                            | Każda społeczność wybiera mechanizmy weryfikacji                             |
| Węzeł właściciela offline | Autorzy z certyfikatem nadal mogą publikować za pośrednictwem innych węzłów                         | Węzły mogą udostępniać kopie, ale nowe wpisy czekają                         |
| Przeglądarka              | Interfejs WWW lokalnego klienta                                                                     | Węzeł peer-to-peer w karcie przeglądarki                                     |
| Główny kompromis          | Można publikować pod nieobecność właściciela, ale nowi użytkownicy zależą od akceptowanego wystawcy | Elastyczna weryfikacja każdego wpisu, ale węzeł społeczności musi być online |
