---
title: "Bitsocial und Usenet"
description: "Usenet-Newsgroups im Vergleich mit Bitsocial-Communitys. Wie man eine Gruppe gründet, Antworten moderiert und Diskussionen bei einem Serverausfall online hält."
---

# Bitsocial und Usenet

Das [Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) ist ein öffentliches Diskussionsnetzwerk mit Themengruppen, den sogenannten Newsgroups. Zwei Personen können über unterschiedliche Newsserver denselben Thread lesen und einander antworten. Auch in einer Bitsocial-App wie [Seedit](/apps/seedit/) können Leser Kopien eines Threads von verschiedenen Peers abrufen.

Der Unterschied zeigt sich beim Antworten. In einer unmoderierten Newsgroup können mehrere Server unabhängig voneinander neue Beiträge annehmen. Bei Bitsocial geht jede Antwort zur Genehmigung an den eigenen Knoten der Community.

## So funktioniert das Usenet

- **Newsgroups.** Wer sich mit einem Newsserver verbindet, sieht die Gruppen, die er anbietet. Newsreader und Server tauschen Beiträge, sogenannte Artikel, über das [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) aus.
- **Threads.** Jeder Artikel hat eine eindeutige `Message-ID`. In der [Kopfzeile `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) einer Antwort stehen die IDs früherer Artikel, sodass Newsreader die Diskussion rekonstruieren können.
- **Verteilung.** Server [leiten Artikel weiter](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) an andere Server, die an diesen Gruppen interessiert sind. Ein Server kann denselben Artikel auf mehreren Wegen erhalten und anhand seiner ID Duplikate aussortieren.
- **Moderation.** In einer moderierten Gruppe gehen eingereichte Artikel vor der Verteilung zur Freigabe an einen [Moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9). Server können Artikel auch lokal filtern, selbst in unmoderierten Gruppen.

## Unterschiede

### Eine Gruppe gründen

Angenommen, du möchtest eine Gruppe zur Reparatur alter Radios gründen. Du kannst sie auf deinem eigenen Newsserver anlegen. Eine [Steuernachricht vom Typ `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) fordert andere Server auf, die Gruppe ebenfalls anzulegen. Jeder Betreiber [entscheidet selbst, ob er der Aufforderung folgt](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Leser, deren Server die Gruppe nicht anbietet, brauchen einen anderen Zugang.

Bei Bitsocial erzeugst du ein [Schlüsselpaar für die Community](/identity-and-ownership/), startest den Community-Knoten und teilst die Adresse der Community. Leser können sie direkt aufrufen, auch wenn keine App sie in einem [Verzeichnis](/directories/) aufführt.

### Wer kann Spam stoppen?

![Unmoderierte Gruppe — A zeigt Werbung, B filtert Werbung. Bitsocial — Knoten sperrt Werbung, A ohne Werbung, B ohne Werbung.](/img/diagrams/usenet.svg)

Filtert ein Usenet-Server eine Anzeige für ein Radiogeschäft heraus, sehen Leser auf einem anderen Server sie möglicherweise trotzdem. In einer moderierten Gruppe kann der Moderator die Anzeige ablehnen, bevor sie in Umlauf kommt.

Eine Bitsocial-Community kann jede Antwort einem [Prüfverfahren](/custom-challenges/) unterziehen und etwa beim ersten Beitrag eines Autors ein Captcha verlangen. Lehnt der Knoten die Antwort ab, gelangt sie gar nicht erst in den Thread der Community. [Moderatoren](/local-moderation/) können Beiträge auch nachträglich entfernen.

### Wenn ein Server offline geht

Stellt dein Usenet-Anbieter den Betrieb ein, kannst du über einen anderen Server weiterpublizieren, der die Gruppe anbietet und Beiträge zulässt. Ältere Threads können Lücken aufweisen. Server können für dieselbe Gruppe unterschiedliche [Aufbewahrungsfristen](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) festlegen.

Geht der Knoten einer Bitsocial-Community offline, ist in der gesamten Community nur noch Lesen möglich. Peers können [die neueste Version weiter bereitstellen](/content-persistence/), solange ihr signierter Datensatz gültig ist. Der Eigentümer kann den Knoten mit demselben Schlüssel und denselben Daten auf einem anderen Rechner wieder starten.

## Vergleich

| Frage                    | Usenet                                                                                      | Bitsocial                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Kategorie                | Öffentliche Newsgroups auf vernetzten Newsservern                                           | Peer-to-Peer-Netzwerk für Communitys                                                  |
| Identität der Gruppe     | Ein serverübergreifender Name                                                               | Ein Schlüsselpaar der Community                                                       |
| Wie findet man Gruppen?  | Gruppenangebot des eigenen Newsservers                                                      | Direkte Adressen und App-Verzeichnisse                                                |
| Speicherort der Beiträge | Kopien auf den beteiligten Servern                                                          | Community-Knoten und Peers, die seine Inhalte verteilen                               |
| Wer nimmt Antworten an?  | Server, die Beiträge zulassen, bei moderierten Gruppen nach Freigabe                        | Der Community-Knoten                                                                  |
| Spamschutz               | Serverfilter und optionale Gruppenmoderation                                                | Jede Community wählt ihre eigenen Prüfverfahren                                       |
| Ausfälle                 | Leser können zu einem anderen Server wechseln, der die Gruppe anbietet                      | Neue Beiträge müssen auf den Community-Knoten warten                                  |
| Wichtigste Abwägung      | Mehrere Wege zum Veröffentlichen, aber die Server können unterschiedliche Verläufe anzeigen | Einheitliche Veröffentlichungsregeln, aber ein bestimmter Knoten muss erreichbar sein |
