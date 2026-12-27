---
title: "Bitsocial i Freenet"
description: "Porównanie sieci Freenet i jej czatu River z Bitsocial pod kątem hostingu, moderacji, prywatności i tego, kto może przyjmować wiadomości pod nieobecność twórcy pokoju."
---

# Bitsocial i Freenet

[Freenet](https://freenet.org/) to sieć peer-to-peer do uruchamiania aplikacji. W jej aplikacji do czatów grupowych [River](https://github.com/freenet/river) każdy pokój ma właściciela, członków i reguły. Węzły Freenet przechowują dane pokoju i sprawdzają nowe wiadomości, więc członkowie mogą rozmawiać dalej, gdy twórca jest offline. W Bitsocial wpisy społeczności też może udostępniać wiele węzłów, ale tylko jej własny węzeł może przyjąć nowy wpis. **Bitsocial przyjął takie rozwiązanie, aby każda społeczność mogła stosować dowolne zabezpieczenia przed spamem, jakie potrafi zaprogramować.**

![Węzły River sprawdzają wiadomości, gdy właściciel jest offline. W Bitsocial węzeł społeczności stosuje jej własne testy. Gdy przestaje działać, publikowanie zostaje wstrzymane, ale inne węzły mogą dalej udostępniać kopie.](/img/diagrams/freenet.svg)

Nazwy Freenet używały dwa projekty. Ta strona dotyczy sieci znanej pierwotnie jako Locutus, która w 2023 r. przyjęła nazwę Freenet. Starsza sieć anonimowych publikacji działa dalej jako [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Jak działa Freenet

- **Kontrakty.** Aplikacja określa swoje dane i reguły ich zmiany w małym programie WebAssembly nazywanym kontraktem. Węzły przechowujące kopie uruchamiają ten sam kod, aby sprawdzać i scalać aktualizacje. Freenet nie ma łańcucha bloków, a zmiana w jednym pokoju nie wymaga zgody reszty sieci. Zobacz [Jak działa River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Pokoje.** Każdy pokój w River ma własny kontrakt. Zawiera on ustawienia podpisane przez właściciela, listę członków, blokady i ograniczoną liczbę ostatnich wiadomości. [Mechanizm weryfikacji wiadomości](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) sprawdza każdą wiadomość za pomocą klucza autora. W każdym pokoju użytkownik ma odrębną tożsamość.
- **Dołączanie.** Członkowie mogą zapraszać inne osoby. Właściciele pokojów publicznych mogą też włączyć [otwarty nabór](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Nowy użytkownik może wtedy przedstawić dowód pracy, aby dołączyć warunkowo. W pokoju obowiązują limity liczby warunkowo przyjętych autorów i liczby przechowywanych wiadomości.
- **Moderacja.** Zaproszenia tworzą drzewo z właścicielem na szczycie. Jeśli członek zaprosi znajomego, a ten dwie kolejne osoby, pierwszy członek może zablokować dowolną z tych trzech osób. River nazywa to [moderacją na podstawie drzewa zaproszeń](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Różnice

### Co się dzieje, gdy gospodarz jest offline

Wyobraźmy sobie pokój, którego twórca wyłącza laptop na weekend. Obecny członek pokoju River nadal może wysłać wiadomość. Dopóki węzły przechowują pokój, mogą samodzielnie sprawdzać podpis członka i stosować reguły pokoju. Zmiana ustawienia zastrzeżonego dla właściciela nadal wymaga jego podpisu.

W Bitsocial właściciel również może wyłączyć laptop, jeśli uruchomił węzeł społeczności gdzie indziej. Gdy sam węzeł przestaje działać, społeczność przechodzi w tryb tylko do odczytu. Inne węzły mogą nadal udostępniać ostatnią opublikowaną wersję, dopóki jej podpisany rekord jest ważny. Nie mogą go odnowić ani przyjąć odpowiedzi. Zobacz [Gdzie i jak długo przechowywane są wpisy](/content-persistence/).

### Kto może zmieniać zasady publikowania

Właściciel pokoju River może zmieniać ustawienia przewidziane w kontrakcie, na przykład liczbę przechowywanych ostatnich wiadomości. Dodanie nowego sposobu przyjmowania członków to większa zmiana. Każdy węzeł weryfikujący pokój musi umieć sprawdzić te same dowody, więc kontrakt musi określać sposób ich weryfikacji.

Operator społeczności Bitsocial może zmienić [mechanizm weryfikacji](/custom-challenges/) w jej węźle. Na przykład [SpamBlocker](../anti-spam/spamblocker.md) może przepuścić odpowiedź bez przerywania rozmowy, a osobę, która wielokrotnie publikuje ten sam link, poprosić o rozwiązanie testu CAPTCHA. Usługa może zmienić sposób wykrywania spamu bez konieczności wdrażania w każdym węźle metody obliczania ryzyka.

**Dlaczego publikowanie zostaje wstrzymane, gdy węzeł jest offline?** Inny węzeł może zweryfikować podpis pod wczorajszym wpisem. Nie może rozstrzygnąć, czy dzisiejsza odpowiedź przejdzie wewnętrzny test antyspamowy. Aplikacja w sieci Freenet mogłaby wymagać podpisanej zgody zewnętrznej usługi, ale wtedy ta usługa też musiałaby być dostępna przy wydawaniu każdej nowej zgody.

W ten sposób społeczności Bitsocial mogą dotrzymać kroku serwisom Web2, gdy spamerzy zmieniają taktykę. Każdy operator może ulepszać testy i ułatwiać publikowanie uczciwym autorom bez aktualizacji protokołu.

### Kto decyduje, które odpowiedzi pojawią się na Twoim profilu?

W River węzły mogą sprawdzić, czy wiadomość uczestnika jest zgodna z regułami pokoju. W Bitsocial nawet profil jednej osoby może być społecznością. Zgodnie z projektem [BSIP-14](https://bsips.bitsocial.net/bsip-14/), jeśli włączysz odpowiedzi na swoim profilu, to Ty wybierasz testy. Węzeł Twojego profilu może przyjmować odpowiedzi, nawet gdy masz wyłączony telefon. Gdy węzeł straci połączenie z siecią, nikt nie zdoła dodać odpowiedzi.

### Członkostwo i prywatność

Każdy, kto zna adres publicznego pokoju River, może czytać wiadomości. Pisanie wymaga przyjęcia do pokoju. W pokojach prywatnych River szyfruje wiadomości, nazwę pokoju i pseudonimy członków. Węzły przechowujące pokój nadal widzą liczbę członków, kto kogo zaprosił i przybliżony czas wysłania wiadomości. Zobacz [Model prywatności River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Społeczności Bitsocial są publiczne. Czytelnik może zasubskrybować społeczność w aplikacji bez wpisywania się na listę członków, a autor może od razu spróbować coś opublikować. Nawet jeśli społeczność pozwala publikować tylko osobom z listy uprawnionych, przyjęte wpisy udostępnia wszystkim. Właściciel przydziela [role moderatorów](/local-moderation/) niezależnie od tego, kto kogo zaprosił do społeczności.

### Przeglądarka

Interfejs WWW River może łączyć się z [lokalnym węzłem Freenet](https://freenet.org/quickstart/). [Wersja demonstracyjna online](https://freenet.org/try/) nie wymaga instalacji, bo korzysta z węzła utrzymywanego przez zespół Freenet. W tym przypadku operator obsługuje również sesję użytkownika.

Aplikacja Bitsocial może uruchomić węzeł w zwykłej karcie przeglądarki. Może pobierać wpisy od innych węzłów i publikować bezpośrednio w społeczności przez pubsub. Zobacz [Peer-to-peer w przeglądarce](/browser-p2p/).

## Porównanie

| Kwestia                    | Freenet i River                                                                 | Bitsocial                                                                     |
| -------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Kategoria                  | Platforma aplikacji peer-to-peer z czatem grupowym                              | Sieć społeczności peer-to-peer                                                |
| Tożsamość                  | Osobny klucz członka w każdym pokoju River                                      | Pary kluczy użytkowników działające w różnych społecznościach                 |
| Gdzie są wpisy             | Ostatnie wiadomości w danych pokoju kopiowanych przez węzły Freenet             | Na węźle społeczności i węzłach udostępniających jej treści                   |
| Kto przyjmuje aktualizacje | Węzły wykonujące kontrakt pokoju                                                | Węzeł społeczności                                                            |
| Twórca offline             | Członkowie mogą rozmawiać, dopóki węzły utrzymują pokój                         | Można publikować, jeśli węzeł społeczności pozostaje online                   |
| Ochrona przed spamem       | Zaproszenia lub dowód pracy oraz limity dla warunkowo przyjętych członków       | Każda społeczność wybiera mechanizmy weryfikacji                              |
| Moderacja                  | Członkowie mogą blokować każdego ze swojej gałęzi drzewa zaproszeń              | Właściciele przydzielają role moderatorów                                     |
| Prywatność                 | Pokoje publiczne i szyfrowane pokoje prywatne                                   | Społeczności publiczne                                                        |
| Przeglądarka               | Interfejs WWW połączony z lokalnym lub zdalnym węzłem                           | Węzeł peer-to-peer w karcie przeglądarki                                      |
| Główny kompromis           | Pokój nie wymaga osobnego hosta, ale węzły muszą umieć sprawdzać te same reguły | Własna weryfikacja każdego wpisu, ale społeczność potrzebuje dostępnego węzła |
