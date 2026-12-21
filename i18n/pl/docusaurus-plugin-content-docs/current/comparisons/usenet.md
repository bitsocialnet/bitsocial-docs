---
title: "Bitsocial i Usenet"
description: "Porównanie grup dyskusyjnych Usenetu ze społecznościami Bitsocial pod kątem zakładania grup, moderowania odpowiedzi i utrzymania dostępu do dyskusji w razie awarii serwera."
---

# Bitsocial i Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) to publiczna sieć dyskusyjna podzielona na tematyczne grupy dyskusyjne. Dwie osoby mogą czytać ten sam wątek i odpowiadać sobie za pośrednictwem różnych serwerów Usenetu. W aplikacji Bitsocial takiej jak [Seedit](/apps/seedit/) czytelnicy również mogą pobierać kopie wątku z różnych węzłów.

Różnica ujawnia się, gdy ktoś odpowiada. W niemoderowanej grupie dyskusyjnej kilka serwerów może niezależnie od siebie przyjmować nowe wpisy. W Bitsocial każda odpowiedź trafia do zatwierdzenia przez własny węzeł społeczności.

## Jak działa Usenet

- **Grupy dyskusyjne.** Czytelnik łączy się z serwerem Usenetu i widzi udostępniane przez niego grupy. Czytniki grup dyskusyjnych i serwery używają protokołu [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) do wymiany wpisów zwanych artykułami.
- **Wątki.** Każdy artykuł ma unikatowy identyfikator `Message-ID`. Odpowiedź zawiera w [nagłówku `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) identyfikatory wcześniejszych artykułów, dzięki czemu czytniki mogą odtworzyć przebieg dyskusji.
- **Rozpowszechnianie.** Serwery [przekazują artykuły](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) innym serwerom zainteresowanym danymi grupami. Serwer może otrzymać ten sam artykuł kilkoma drogami i odrzucić duplikaty na podstawie identyfikatora.
- **Moderacja.** W moderowanej grupie zgłoszone artykuły przed rozesłaniem trafiają do [moderatora](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) do zatwierdzenia. Serwery mogą też lokalnie filtrować artykuły, nawet w grupach niemoderowanych.

## Różnice

### Zakładanie grupy

Załóżmy, że chcesz założyć grupę o naprawie starych radioodbiorników. Możesz ją dodać na własnym serwerze Usenetu. [Komunikat sterujący `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) zawiera prośbę do innych serwerów, by również utworzyły tę grupę. Każdy operator [sam decyduje, czy spełnić prośbę](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Czytelnicy, których serwer pominie grupę, muszą znaleźć inny sposób, by do niej dotrzeć.

W Bitsocial tworzysz [parę kluczy społeczności](/identity-and-ownership/), uruchamiasz jej węzeł i udostępniasz adres społeczności. Czytelnicy mogą ją otworzyć bezpośrednio, nawet jeśli żadna aplikacja nie wymienia jej w swoim [katalogu](/directories/).

### Kto może zatrzymać spam

![Grupa bez moderacji — A pokazuje reklamę, B ją ukrywa. Bitsocial — Węzeł odrzuca reklamę, A bez reklamy, B bez reklamy.](/img/diagrams/usenet.svg)

Jeśli jeden serwer Usenetu odfiltruje reklamę sklepu z radioodbiornikami, czytelnicy na innym serwerze nadal mogą ją zobaczyć. W grupie moderowanej moderator może odrzucić reklamę, zanim trafi ona do obiegu.

Społeczność Bitsocial może stosować [weryfikację](/custom-challenges/) przy każdej odpowiedzi, na przykład test CAPTCHA dla osób piszących po raz pierwszy. Jeśli węzeł odrzuci odpowiedź, nigdy nie trafi ona do wątku społeczności. [Moderatorzy](/local-moderation/) mogą też usuwać wpisy później.

### Gdy serwer przestaje działać

Jeśli twój operator Usenetu zakończy działalność, możesz nadal publikować przez inny serwer, który udostępnia grupę i pozwala na wysyłanie wpisów. W starych wątkach mogą pojawić się luki. Serwery mogą ustalać różne [okresy przechowywania artykułów](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) dla tej samej grupy.

Jeśli węzeł społeczności Bitsocial odłączy się od sieci, cała społeczność przechodzi w tryb tylko do odczytu. Inne węzły mogą [nadal udostępniać najnowszą wersję](/content-persistence/), dopóki jej podpisany rekord jest ważny. Właściciel może ponownie uruchomić węzeł na innym komputerze z tym samym kluczem i tymi samymi danymi.

## Porównanie

| Kwestia                  | Usenet                                                                                       | Bitsocial                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Kategoria                | Publiczne grupy dyskusyjne na połączonych ze sobą serwerach Usenetu                          | Sieć społeczności peer-to-peer                                             |
| Tożsamość grupy          | Wspólna nazwa na różnych serwerach                                                           | Para kluczy społeczności                                                   |
| Wyszukiwanie grup        | Grupy udostępniane przez serwer czytelnika                                                   | Bezpośrednie adresy i katalogi w aplikacjach                               |
| Gdzie są wpisy           | Kopie na serwerach uczestniczących w wymianie                                                | Na węźle społeczności i węzłach udostępniających jej treści                |
| Kto przyjmuje odpowiedzi | Serwery umożliwiające publikowanie, w grupach moderowanych po zatwierdzeniu przez moderatora | Węzeł społeczności                                                         |
| Ochrona przed spamem     | Filtry serwerów i opcjonalna moderacja grup                                                  | Każda społeczność wybiera mechanizmy weryfikacji                           |
| Awarie                   | Czytelnicy mogą przejść na inny serwer udostępniający grupę                                  | Nowe wpisy czekają na powrót węzła społeczności                            |
| Główny kompromis         | Wiele sposobów publikowania, ale serwery mogą wyświetlać różne historie dyskusji             | Jednolite zasady publikowania, ale jeden konkretny węzeł musi być dostępny |
