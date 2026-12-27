---
title: Lokalna moderacja, a nie globalne zakazy
description: Co ma na myśli Bitsocial, gdy mówi, że umiar ma charakter lokalny.
---

# Lokalna moderacja, a nie globalne zakazy

Bitsocial nie jest wolny od moderacji. Jest to moderacja bez superadministratora na poziomie protokołu.

Właściciele społeczności nadal ustalają zasady dotyczące swoich własnych przestrzeni. Aplikacje nadal decydują, co indeksują, oceniają i wyróżniają. Bitsocial nie obejmuje globalnego organu, który może skonfiskować społeczność lub usunąć tożsamość z samej sieci.

Aby zapoznać się z szerszym, prostym angielskim przewodnikiem na temat własności społeczności, publikacji, wyzwań i podpisów moderatorów, przeczytaj [Kompletne wyjaśnienie protokołu Bitsocial dla laika](./layman-protocol-explanation.md).

## Jak działa umiar

- Właściciel społeczności może moderować tę społeczność
- Aplikacja może wybrać, co będzie indeksować lub wyświetlać
- Użytkownik może przenieść się do innej społeczności lub innej aplikacji

Jeśli jedna aplikacja Cię odfiltruje, inna będzie nadal mogła Cię wyświetlać. Jeśli jedna społeczność Cię odrzuci, inna może Cię zaakceptować lub możesz stworzyć własną.

![Jeden opublikowany wpis — Aplikacja A → Odfiltrowany, Aplikacja B → Widoczny](/img/diagrams/local-moderation.svg)

## Role i uprawnienia w społeczności

Wartości `owner`, `admin` i `moderator` w `community.roles` nadają rzeczywiste uprawnienia w jednej społeczności. W pkc-js 0.0.101 węzeł społeczności tak sprawdza podpisane publikacje otrzymane przez pubsub.

| Działanie                                                                                        | Moderator | Administrator | Właściciel |
| ------------------------------------------------------------------------------------------------ | --------- | ------------- | ---------- |
| Moderowanie treści, m.in. usuwanie wpisów, blokowanie wątków i zatwierdzanie oczekujących wpisów | Tak       | Tak           | Tak        |
| Zmiana publicznych właściwości, takich jak tytuł, opis, zasady i funkcje                         | Nie       | Tak           | Tak        |
| Zmiana `community.roles`                                                                         | Nie       | Nie           | Tak        |
| Edycja starszego pola `address`                                                                  | Nie       | Nie           | Tak        |
| Edycja prywatnych ustawień `community.settings`, w tym konfiguracji wyzwań                       | Nie       | Nie           | Nie        |

Moderacja używa `createCommentModeration()`, a publiczne zmiany społeczności `createCommunityEdit()`. Obie operacje to podpisane publikacje i przechodzą wymianę wyzwań ze społecznością. Rola nie zwalnia automatycznie z wyzwań, ale operator węzła może ustawić wyjątki dla wybranych ról.

Sprawdzenie roli uwierzytelnia osobę podpisującą publikację. Wpis roli może zawierać adres autora wyprowadzony z klucza lub domenę. Domena musi odpowiadać nazwie podanej przez autora i wskazywać klucz podpisujący. Samo podanie adresu nie nadaje jego uprawnień.

### Role publiczne i kontrola hostingu

Prywatne ustawienia `community.settings` zmienia się przez `community.edit()` na węźle hostującym, lokalnie lub przez uprzywilejowany dostęp RPC. Obejmuje to faktyczną konfigurację wyzwań. Publiczny rekord `community.challenges` jedynie opisuje skonfigurowane wyzwania. Nawet konto z rolą `owner` nie może opublikować zmiany prywatnych ustawień przez pubsub.

Rola `owner` sama w sobie nie daje klucza prywatnego społeczności ani dostępu do węzła hostującego. Uruchomienie, zatrzymanie i usunięcie społeczności też należą do zarządzania węzłem. Lokalne prawo operatora do edycji jest niezależne od wpisu wybranego konta w `community.roles`. Model kontroli kluczy opisuje [Tożsamość i własność społeczności](./identity-and-ownership.md).

Ograniczenie do właściciela dotyczy konkretnych pól, a nie każdej potencjalnie niszczącej zmiany. Wersja 0.0.101 sprawdza wprost `roles` i starsze `address`, lecz pomija nowsze publiczne pole `name`. Nie daje to gwarancji, że tylko właściciel może zmieniać wszystkie właściwości tożsamości.

### Implementacja i historia

Granice określają [kontrole uprawnień w pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) i [testy edycji społeczności](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265). Już [testy z grudnia 2024 r.](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) autorstwa Rinse12 rozróżniają trzy role. W [zgłoszeniu nr 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) potwierdził wdrożenie zdalnej edycji społeczności.

## Czego Bitsocial unika

Bitsocial unika znanego wąskiego gardła platformy, w którym jedna firma kontroluje:

- wykres społeczny
- baza danych moderacji
- powierzchnię odkrywczą
- przestrzeń nazw konta

Ten centralny punkt sprawia, że ​​decyzja dotycząca polityki dotyczącej produktu staje się zakazem obejmującym całą sieć.

## Praktyczny kompromis

Lokalna moderacja nie oznacza, że ​​każda aplikacja będzie wyglądać identycznie. Oznacza to, że konsekwencje umiaru mają nadal ograniczony zakres:

- wewnątrz tej społeczności obowiązują zasady społeczności
- reguły aplikacji obowiązują w tej aplikacji
- żadne z nich nie staje się automatycznie prawem protokolarnym

To właśnie stara się zachować zasada „żadnych globalnych zakazów”.
