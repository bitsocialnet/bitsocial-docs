---
title: "Bitsocial i Aether"
description: "Porównanie forów peer-to-peer w Aether z Bitsocial pod kątem wyborów moderatorów, lokalnego filtrowania, dowodu pracy i czasu dostępności wpisów."
---

# Bitsocial i Aether

[Aether](https://getaether.net/) to aplikacja do dyskusji peer-to-peer z działami tematycznymi, wątkami i głosowaniem. Podobnie jak [Seedit](/apps/seedit/) pozwala założyć społeczność bez proszenia operatora platformy o miejsce na jej utrzymanie.

Decyzja moderatora ma w obu systemach inne znaczenie. W Aether dwie osoby mogą mieć tę samą kopię wątku i różne zdanie o tym, które odpowiedzi ukryć. W Bitsocial węzeł społeczności decyduje już o tym, które odpowiedzi w ogóle trafią do wątku.

## Jak działa Aether

- **Replikacja.** Węzły Aether starają się przechowywać kopię najnowszych treści tekstowych z całej sieci, w tym wpisów z działów, których czytelnik nigdy nie otworzył. Po połączeniu wymieniają się zmianami. Każdy klient na podstawie wspólnych danych tworzy własny widok działów i wątków. Zobacz [Opis techniczny Aether](https://getaether.net/docs/tech/).
- **Tożsamość i spam.** Użytkownicy podpisują swoje publikacje za pomocą pary kluczy. Każda zmiana, także głos, zawiera ponadto dowód pracy oparty na Hashcash. Wygenerowanie go wymaga od nadawcy czasu obliczeniowego, a węzły sprawdzają go przed przyjęciem zmiany.
- **Przechowywanie.** Klient przechowuje historię sieciową i lokalną [domyślnie przez 180 dni](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88). Gdy węzeł osiąga limit czasu lub miejsca, zaczyna usuwać treści, w których najdawniej odnotowano aktywność.
- **Moderacja.** Twórca działu może wyznaczać moderatorów. Ich działania trafiają do publicznego dziennika, a czytelnik może lokalnie wyłączyć danego moderatora. W [modelu moderacji](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) Aether wybory czytelnika mają pierwszeństwo przed ustawieniami domyślnymi działu.

## Różnice

### Co się dzieje, gdy moderator usuwa odpowiedź

![Aether — Czytelnik wybiera (A widzi odpowiedź, B ją ukrywa). Bitsocial — Usunięcie przyjęte (A widzi usunięcie, B widzi usunięcie).](/img/diagrams/aether.svg)

Załóżmy, że moderator usuwa odpowiedź jako niezwiązaną z tematem. Aether rozpowszechnia informację o tym działaniu wraz z dyskusją. U czytelnika, który ufa temu moderatorowi, odpowiedź jest ukryta. Ktoś, kto wyłączył moderatora, nadal widzi ją w swojej kopii. Obie osoby mogą pozostać w tym samym dziale.

W Bitsocial węzeł społeczności sprawdza podpisane żądanie moderatora na podstawie ról przypisanych przez właściciela. Jeśli zaakceptuje usunięcie, społeczność publikuje zmianę dla wszystkich. Ktoś, kto zapisał pierwotną odpowiedź, może nadal mieć jej kopię. Każda aplikacja może też filtrować wyświetlane treści. Zobacz [Moderacja lokalna](/local-moderation/).

### Kto wybiera moderatorów

[Zasady wyborów](https://getaether.net/docs/faq/voting_and_elections/) w Aether opisują głosowanie ciągłe. Osoby udzielające się w dziale mogą głosować za dodaniem lub odwołaniem moderatora. Jawne głosy są ważne przez sześć miesięcy, a wynik wyznacza ustawienia domyślne dla czytelników, którzy nie dokonali własnego wyboru. [Karta wyborów w opublikowanym kodzie klienta](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) wciąż zawiera tylko tymczasową treść. FAQ opisuje planowany przebieg głosowania, ale ta wersja karty nie pozwala oddać głosu.

W Bitsocial właściciel wybiera moderatorów danej społeczności. Dwie społeczności z różnymi zespołami moderatorów mogą rywalizować o ten sam temat w [katalogu](/directories/) aplikacji. Jeśli inna społeczność zdobędzie ścieżkę `/s/funny` w Seedit, nowi odwiedzający trafią do niej. Poprzednia społeczność zachowa moderatorów, wpisy i adres.

### Gdzie zatrzymuje się spam

Aether podnosi koszt masowego publikowania, wymagając pracy przy każdej zmianie. Po przejściu weryfikacji w sieci wpis może być kopiowany przez węzły, nawet jeśli ich czytelnicy go ukrywają. W Bitsocial każda społeczność może stosować inną [weryfikację](/custom-challenges/), zanim wpis trafi do jej kanału. Jedna może wymagać testu CAPTCHA, a inna sprawdzać listę uprawnionych. Odrzucone wpisy nie trafiają do danych publikowanych przez tę społeczność.

### Co musi przechowywać każdy czytelnik

Dzięki szerokiej replikacji w Aether czytelnik może otworzyć kolejny dział, korzystając z danych, które ma już na dysku. Oznacza to też, że po nowej instalacji trzeba pobrać zaległe zmiany wykraczające daleko poza subskrypcje czytelnika.

Klient Bitsocial pobiera społeczności i wątki otwierane przez czytelnika. Dostarcza je węzeł społeczności oraz inne węzły udostępniające treść. Społeczności same ustalają zasady przechowywania, więc forum obrazkowe z krótkotrwałymi wpisami i forum z wieloletnią historią mogą używać tego samego protokołu. Nowe wpisy wymagają dostępności węzła społeczności. Zobacz [Gdzie i jak długo przechowywane są wpisy](/content-persistence/).

## Stan projektu

Ostatnia pozycja w [dzienniku zmian wersji komputerowej](https://getaether.net/docs/changelog/) Aether to `2.0.0.dev.15` z listopada 2020 r. [Ostatni commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) w domyślnej gałęzi oryginalnego klienta pochodzi z lipca 2021 r. Nie wiadomo, ile węzłów nadal wymienia się wpisami.

## Porównanie

| Kwestia              | Aether                                                                           | Bitsocial                                                                        |
| -------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Kategoria            | Aplikacja do dyskusji peer-to-peer                                               | Sieć społeczności peer-to-peer                                                   |
| Tożsamość            | Pary kluczy użytkowników                                                         | Pary kluczy Ed25519 użytkowników i społeczności                                  |
| Co przechowuje węzeł | Najnowsze teksty z różnych działów                                               | Treści społeczności, które czyta lub udostępnia                                  |
| Publikowanie         | Węzły wymieniają się podpisanymi zmianami bezpośrednio                           | Węzeł społeczności przyjmuje lub odrzuca każdy wpis                              |
| Ochrona przed spamem | Dowód pracy przy każdej zmianie                                                  | Mechanizmy weryfikacji wybrane przez społeczność                                 |
| Moderacja            | Jawne działania, które czytelnicy mogą lokalnie zignorować                       | Właściciele przydzielają role, a węzeł społeczności stosuje decyzje              |
| Przechowywanie       | Domyślnie 180 dni, z uwzględnieniem lokalnych limitów                            | Każda społeczność ustala własne zasady                                           |
| Przeglądarka         | Klient komputerowy z wbudowanym węzłem                                           | Węzeł peer-to-peer w karcie przeglądarki                                         |
| Główny kompromis     | Czytelnicy mogą wybierać moderatorów, ale węzły kopiują też niezwiązane dyskusje | Czytelnicy pobierają dane wybiórczo, ale nowe wpisy zależą od węzła społeczności |
