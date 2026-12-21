---
title: Bitsocial Seeder
description: "Zapewnij dostęp do stron społeczności, gdy niewielu czytelników korzysta z komputerów."
sidebar_position: 5
---

# Bitsocial Seeder

Aplikacje komputerowe już udostępniają wczytane społeczności. Osobny seeder na publicznym serwerze może dostarczać kopie przez całą dobę.

## Za domowym routerem

Przeglądarka może nie połączyć się bezpośrednio z węzłem właściciela. Oba mogą łączyć się z publicznym seederem, który udostępnia strony i przekazuje wyzwania wymagane do publikacji.

![Węzeł społeczności i przeglądarka łączą się z publicznym seederem.](/img/diagrams/bitsocial-seeder.svg)

Węzeł właściciela nadal decyduje, które wpisy przyjąć. Gdy jest offline, czytelnicy mogą pobierać udostępnione kopie, ale nowe wpisy muszą poczekać.

## Uruchom seeder

Seeder używa lokalnego demona Bitsocial lub uruchamia dołączony. Na osobnym serwerze zalecamy Docker Compose.

[Instrukcja konfiguracji](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Kod źródłowy](https://github.com/bitsocialnet/bitsocial-seeder)
