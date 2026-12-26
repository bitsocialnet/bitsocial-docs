---
title: Niestandardowe wyzwania antyspamowe
description: "Jak społeczności Bitsocial mogą stale ulepszać ochronę przed spamem, a przy tym ułatwiać autorom publikowanie."
---

# Niestandardowe wyzwania antyspamowe

Wybierasz **Opublikuj** i odpowiedź trafia do dyskusji. Być może właśnie udało Ci się przejść kontrolę antyspamową, choć nie pojawił się żaden test CAPTCHA.

**Wyzwanie** to kontrola, którą społeczność przeprowadza przed przyjęciem wpisu, odpowiedzi lub głosu. **Każda społeczność może stosować dowolny test, jaki potrafi zaprogramować.** Jej węzeł może sprawdzić wiek konta, reputację, adres IP lub listę uprawnionych osób. Może poprosić o kod zaproszenia, weryfikację przez SMS, drobną opłatę lub dowód posiadania tokena. Może też łączyć kilka testów.

## Jak SpamBlocker może uprościć publikowanie

Załóżmy, że logujesz się, żeby opublikować pierwszą odpowiedź w społeczności korzystającej z usługi [SpamBlocker](./anti-spam/spamblocker.md). Kilka minut później odpowiadasz ponownie. SpamBlocker sprawdza nową odpowiedź i może uwzględnić Twoje wcześniejsze logowanie. Jeśli to wystarczy, możesz kontynuować rozmowę bez dodatkowych czynności.

![SpamBlocker sprawdza obie odpowiedzi. Przy pierwszej się logujesz, kolejna przechodzi bez dodatkowych pytań.](/img/diagrams/spamblocker-replies.svg)

Społeczność decyduje, kiedy prosić o weryfikację. Wpis o niskim ryzyku może przejść automatycznie. Osoba, która w krótkim czasie wielokrotnie publikuje ten sam link, może zostać poproszona o rozwiązanie testu CAPTCHA lub zalogowanie się. Społeczność może od razu odrzucić prawdopodobny spam. Zasady dotyczące rodzaju połączenia mogą wymagać logowania nawet przy niskiej ocenie ryzyka.

## Kto może odpowiadać na Twoje wpisy?

Zgodnie z projektem [BSIP-14](https://bsips.bitsocial.net/bsip-14/) Twój profil jest społecznością, w której tylko Ty możesz rozpocząć wątek. Domyślnie inni nie mogą tam odpowiadać. Jeśli włączysz odpowiedzi, **to Ty decydujesz, jak Twój profil je sprawdza**.

Seedit tworzy obecnie profile, na których publikować może tylko właściciel. Wyobraź sobie dwie osoby korzystające z aplikacji, która pozwala odpowiadać na profilach. Maya korzysta z narzędzia SpamBlocker, żeby stali uczestnicy mogli odpowiadać bez ponownego logowania. Leo przyjmuje odpowiedzi tylko od osób ze swojej listy uprawnionych. Każde z nich może zmienić własne zasady bez wpływu na drugą osobę.

Te zasady dotyczą dyskusji na Twoim profilu. Jeśli udostępnisz tam kopię wpisu z forum, w pierwotnym wątku nadal obowiązują zasady forum.

## Dlaczego węzeł społeczności musi być online

Węzły mogą udostępniać kopie zaakceptowanych wpisów. Tylko własny węzeł społeczności może przyjąć nowy wpis. Gdy się rozłączy, **publikowanie zostaje wstrzymane**. Węzeł z kopią dyskusji nie ma uprawnień, by pominąć kontrolę lub zastąpić ją własną.

Dzięki temu operator może wykorzystywać prywatne informacje, takie jak historia ostatnich prób, bez udostępniania ich wszystkim węzłom. Każda społeczność decyduje, którym usługom ufa i czego wymaga od autorów.

![Ten sam autor — Społeczność A → Rozwiąż captcha, Społeczność B → Podaj kod](/img/diagrams/custom-challenges.svg)

## Jak dotrzymać kroku serwisom Web2

Gdy spamerzy zmieniają taktykę, serwis Web2 może zmienić sposób ich wykrywania. Społeczność Bitsocial ma taką samą swobodę. Może zacząć wykrywać powtarzające się linki i prosić o rozwiązanie testu CAPTCHA tylko autorów podejrzanych wpisów. Stali uczestnicy mogą od razu wrócić do rozmowy.

[Protokół](./layman-protocol-explanation.md) określa, jak aplikacja i społeczność przekazują sobie wyzwanie i odpowiedź. Aplikacja decyduje, jak je pokazać. Operator może stale ulepszać kod, który określa, **kiedy prosić o weryfikację**, bez czekania na aktualizację protokołu czy nakłaniania innych społeczności do przyjęcia tych samych zasad.
