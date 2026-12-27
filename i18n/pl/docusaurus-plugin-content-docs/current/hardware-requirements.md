---
title: Wymagania sprzętowe
description: "Czego potrzebuje pełny węzeł Bitsocial, od profilu lub kilku tablic na Raspberry Pi po społeczność z milionem komentarzy."
---

# Wymagania sprzętowe

Pełny węzeł Bitsocial składa się z demona [Kubo](https://github.com/ipfs/kubo) (IPFS) i procesu Node.js obsługującego protokół. Oba uruchamiają [`bitsocial-cli`](/developer-tools/cli/) oraz aplikacje komputerowe [5chan](/apps/5chan/) i [Seedit](/apps/seedit/), niezależnie od tego, czy węzeł obsługuje jeden profil, kilka tablic czy dużą społeczność.

Potrzebuje znacznie mniej zasobów niż typowy węzeł IPFS. Treści to wyłącznie tekst, węzeł przechowuje tylko własne społeczności, a inne węzły znajduje przez trackery HTTP zamiast DHT sieci IPFS.

## Szybki przegląd

| Zawartość węzła                                                     | RAM   | CPU                   | Dysk                                     | Przykładowy sprzęt                                   |
| ------------------------------------------------------------------- | ----- | --------------------- | ---------------------------------------- | ---------------------------------------------------- |
| [Profil](#profiles-and-desktop-apps) lub kilka małych społeczności  | 2 GB  | 2 rdzenie, 64 bity    | 16 GB, najlepiej SSD                     | Raspberry Pi 4 lub 5 (minimum 2 GB), najmniejszy VPS |
| Dziesiątki tablic lub społeczność z dziesiątkami tysięcy komentarzy | 4 GB  | 4 rdzenie             | SSD 64 GB                                | Raspberry Pi 5 (4 lub 8 GB) z SSD, mały VPS          |
| Społeczność z setkami tysięcy do miliona komentarzy                 | 16 GB | co najmniej 4 rdzenie | SSD NVMe, ok. 20 GB na milion komentarzy | Komputer stacjonarny, mini PC lub średni VPS         |

[Aplikacje komputerowe](#profiles-and-desktop-apps) uruchamiają ten sam węzeł, więc tabela dotyczy też ich społeczności. To zalecenia oparte na poniższych pomiarach, z zapasem na system operacyjny i największe obciążenie przy pierwszej publikacji po restarcie. Nie są to sztywne limity.

## Skąd niższe wymagania niż w typowym węźle IPFS

README Kubo zaleca co najmniej 6 GB RAM i 2 rdzenie CPU. Znaczną część zużywa Amino DHT na tablicę routingu i ponowne ogłaszanie każdego zapisanego bloku w DHT (według Kubo ok. 1 GiB RAM na 20 milionów elementów). Bitsocial w ogóle nie używa DHT.

- **Trackery zamiast DHT.** Własny routing Kubo kieruje zapytania i ogłoszenia o treści wyłącznie do trackerów HTTP (domyślnie sześć w `bitsocial-cli`). Rekordy społeczności trafiają do pubsub. Nie ma tablicy routingu DHT ani cyklicznego odświeżania wpisów DHT. Trackery przechowują ogłoszenia przez 24 godziny, więc węzeł ponownie ogłasza udostępniane treści. Zobacz [protokół peer-to-peer](/peer-to-peer-protocol/).
- **Tylko tekst.** Wpis to podpisany tekst do 40 KB. Zdjęcia i filmy to linki do innych serwerów, więc węzeł nie przechowuje ani nie udostępnia multimediów.
- **Własne społeczności.** Węzeł przechowuje tylko obsługiwane społeczności. Czas przechowywania wpisów określają [zasady danej społeczności](/content-persistence/).
- **Usuwanie starych stron.** Aktualizacja zapisuje strony społeczności od nowa, a `bitsocial-cli` co godzinę uruchamia mechanizm oczyszczania Kubo usuwający stare wersje.

## Wyniki pomiarów

Zalecenia wynikają z obserwacji głównego węzła zespołu Bitsocial i testu dużej tablicy w [pkc-js](https://github.com/pkcprotocol/pkc-js), bibliotece protokołu używanej przez każdy węzeł. Raspberry Pi jeszcze nie testowano bezpośrednio. Szacunki opierają się na zużyciu pamięci i dysku.

| Węzeł                                                          | Pamięć Node.js                            | Pamięć Kubo  | Dysk                                                            |
| -------------------------------------------------------------- | ----------------------------------------- | ------------ | --------------------------------------------------------------- |
| Główny, 75 społeczności, trzy dni po restarcie                 | ok. 630 MB i ok. 115 MB w pamięci wymiany | ok. 205 MB   | brak pomiaru                                                    |
| Test, 2000 wątków, 62 298 komentarzy, pierwsza publikacja      | maks. 1,66 GB                             | maks. 210 MB | brak pomiaru                                                    |
| Test, 33 000 wątków, 1 020 719 komentarzy, pierwsza publikacja | maks. 6,4 GB                              | maks. 914 MB | SQLite 1,9 GB, repozytorium Kubo do 15,5 GB przed oczyszczeniem |

![Szczytowe zużycie pamięci przy pierwszej publikacji 62 298 i 1 020 719 komentarzy wzrosło z 1,66 do 6,4 GB dla Node.js i z 210 do 914 MB dla Kubo.](/img/diagrams/hardware-requirements.svg)

W październiku 2026 r. z Kubo 0.43.1 i Node.js 22 przy 62 298 komentarzach pierwszy cykl publikacji trwał 19,7 s, kolejny 3,7 s. Przy milionie było to 18,9 min i ok. 5 min. Po starcie węzeł ponownie dodaje do Kubo wszystkie zapisane komentarze i odbudowuje każdą stronę, więc pierwszy cykl zużywa najwięcej pamięci. Później zużycie spada.

## CPU

Małym węzłom wystarczą dwa 64-bitowe rdzenie, bo Kubo i Node.js działają równolegle. Szybszy CPU głównie skraca cykl publikacji, czyli oczekiwanie czytelników na nowy wpis. Przy milionie komentarzy cykl trwał kilka minut. Przy tej skali wybierz komputer stacjonarny, mini PC lub VPS zamiast Raspberry Pi.

## Dysk

Zużycie miejsca rośnie z liczbą komentarzy. **SQLite** przechowuje osobną bazę każdej społeczności, ok. 2 KB na komentarz. **Kubo** przechowuje komentarze, aktualne strony oraz poprzednie do kolejnego cogodzinnego oczyszczenia. Przeznacz ok. 20 GB na milion komentarzy wraz ze szczytami. Tablica usuwająca stare wątki (5chan domyślnie po 48 godzinach) pozostaje mała nawet przy dużym ruchu.

Użyj SSD. SQLite i Kubo stale zapisują dane. Drobne losowe zapisy są powolne na kartach microSD i zużywają je. Podłącz SSD przez USB 3 do Raspberry Pi lub uruchamiaj z niego system. Na Pi 5 możesz też użyć NVMe HAT.

## Sieć i dostępność

- **Przepustowość.** Wystarczy dowolne stałe łącze szerokopasmowe. Ruch to tekst, podpisane wpisy, głosy i strony wpisów. Wysyłanie jest ważniejsze od pobierania, bo czytelnicy pobierają strony z węzła. Wraz ze wzrostem społeczności czytelnicy i [seederzy](/content-persistence/#who-keeps-posts-online) dzielą obciążenie.
- **Czas pracy.** Tylko działający węzeł odpowiada na wyzwania i przyjmuje nowe wpisy. Użyj stale włączonego komputera.
- **Łączność.** Sprawdź dostęp z komputerów i przeglądarek przez `bitsocial reachability status` (`bitsocial-cli` od 0.19.123). Polecenie `bitsocial reachability setup` przekieruje porty przez UPnP za routerem i uzyska certyfikat zaufany w przeglądarkach. Seederzy także umożliwiają przeglądarkom dostęp do społeczności za domowymi routerami.

## System operacyjny

- 64-bitowy Linux, macOS lub Windows. Na Raspberry Pi użyj 64-bitowego Raspberry Pi OS.
- Instalacja `bitsocial-cli` przez npm wymaga [obsługiwanej wersji Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (22.x ≥ 22.23.5, 24.x ≥ 24.22.3, ≥ 26.15.1). Obraz Dockera obsługuje `linux/amd64` i `linux/arm64`. Zobacz [Bitsocial CLI](/developer-tools/cli/).

## Profile i aplikacje komputerowe {#profiles-and-desktop-apps}

- **Profile.** Według projektu [BSIP-14](https://bsips.bitsocial.net/bsip-14/) profil to zwykła społeczność, w której publikuje tylko jej autor. To najmniejsze zadanie węzła, więc wystarczy pierwszy wiersz tabeli. Przejście z hostowanego RPC na własny węzeł profilu na Raspberry Pi to [droga do niezależności](/flagship-bitsocial-app/#non-custodial-rpc) przewidziana w Bitsocial.
- **Aplikacje komputerowe.** 5chan i Seedit zawierają Kubo i uruchamiają ten sam węzeł z identycznym routingiem przez trackery. Podczas pracy udostępniają otwierane społeczności i potrzebują trochę więcej pamięci niż `bitsocial-cli` na okno aplikacji. Społeczność działa tylko przy otwartej aplikacji. Jeśli inni na niej polegają, użyj `bitsocial-cli` na stale włączonym komputerze.
