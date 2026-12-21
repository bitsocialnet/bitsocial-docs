---
title: "Bitsocial und Aether"
description: "Aethers Peer-to-Peer-Diskussionsforen im Vergleich mit Bitsocial. Wie Moderatoren gewählt und Inhalte lokal gefiltert werden, welche Rolle Proof of Work spielt und wie lange Beiträge online bleiben."
---

# Bitsocial und Aether

[Aether](https://getaether.net/) ist eine Peer-to-Peer-Diskussions-App mit Themenforen, Diskussionssträngen und Abstimmungen. Wie bei [Seedit](/apps/seedit/) kann jeder eine Community gründen, ohne einen Plattformbetreiber um Speicherplatz dafür bitten zu müssen.

Eine Moderationsentscheidung hat in den beiden Systemen unterschiedliche Folgen. Bei Aether können zwei Personen dieselbe Kopie eines Threads besitzen und sich uneinig sein, welche Antworten ausgeblendet werden sollen. Bei Bitsocial entscheidet der Community-Knoten, welche Antworten überhaupt in den Thread aufgenommen werden.

## So funktioniert Aether

- **Replikation.** Aether-Peers versuchen, eine Kopie der neueren Texte aus dem gesamten Netzwerk zu behalten, einschließlich der Beiträge aus Foren, die der Leser nie geöffnet hat. Beim Verbindungsaufbau tauschen sie Änderungen aus. Aus diesen gemeinsamen Daten erstellt jeder Client seine eigene Ansicht der Foren und Threads. Siehe den [technischen Überblick zu Aether](https://getaether.net/docs/tech/).
- **Identität und Spam.** Nutzer signieren ihre Beiträge mit einem Schlüsselpaar. Jede Änderung, auch eine Stimmabgabe, enthält zusätzlich einen auf Hashcash basierenden Arbeitsnachweis (Proof of Work). Der Absender wendet dafür Rechenzeit auf. Peers prüfen den Nachweis, bevor sie die Änderung annehmen.
- **Aufbewahrung.** Für den Netzwerkverlauf und den lokalen Verlauf sieht der Client [standardmäßig 180 Tage](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) vor. Erreicht ein Peer die Zeit- oder Speichergrenze, löscht er zuerst Inhalte, bei denen die letzte Aktivität am weitesten zurückliegt.
- **Moderation.** Der Gründer eines Forums kann Moderatoren ernennen. Ihre Aktionen erscheinen in einem öffentlichen Protokoll und Leser können einzelne Moderatoren lokal deaktivieren. In [Aethers Moderationsmodell](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337) haben die Entscheidungen des Lesers Vorrang vor den Standardeinstellungen des Forums.

## Unterschiede

### Was passiert, wenn ein Moderator eine Antwort entfernt?

![Aether — Leser wählt (A sieht Antwort, B blendet sie aus). Bitsocial — Löschung bestätigt (A sieht Löschung, B sieht Löschung).](/img/diagrams/aether.svg)

Angenommen, ein Moderator entfernt eine Antwort, weil sie vom Thema abweicht. Aether verbreitet die Moderationsaktion zusammen mit der Diskussion. Wer diesem Moderator vertraut, sieht die Antwort nicht mehr. Wer ihn deaktiviert hat, kann sie in der eigenen Kopie weiterhin sehen. Beide können im selben Forum bleiben.

Bei Bitsocial prüft der Community-Knoten die signierte Anfrage des Moderators anhand der vom Eigentümer vergebenen Rollen. Stimmt er der Entfernung zu, veröffentlicht die Community die Änderung für alle. Wer die ursprüngliche Antwort gespeichert hat, besitzt möglicherweise noch eine Kopie. Jede App kann zusätzlich filtern, was sie anzeigt. Siehe [Lokale Moderation](/local-moderation/).

### Wer wählt die Moderatoren?

[Aethers Wahlregeln](https://getaether.net/docs/faq/voting_and_elections/) beschreiben eine laufende Abstimmung. Teilnehmer können dafür stimmen, einen Moderator zu ernennen oder abzusetzen. Die Stimmen sind öffentlich und gelten sechs Monate. Das Ergebnis bestimmt die Voreinstellung für Leser, die keine eigene Wahl getroffen haben. Der [Wahlen-Tab im veröffentlichten Quellcode des Clients](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) zeigt noch einen Platzhalter. Die FAQ beschreiben das geplante Wahlverfahren, doch in dieser Version des Tabs lässt sich keine Stimme abgeben.

Bei Bitsocial wählt der Eigentümer die Moderatoren seiner Community aus. Zwei Communitys mit unterschiedlichen Moderationsteams können im [Verzeichnis](/directories/) einer App um dasselbe Thema konkurrieren. Erhält bei Seedit eine andere Community den Pfad `/s/funny`, landen neue Besucher dort. Die bisherige Community behält ihre Moderatoren, Beiträge und Adresse.

### Wo wird Spam abgefangen?

Aether verteuert das massenhafte Veröffentlichen, indem es für jede Änderung Rechenarbeit verlangt. Besteht ein Beitrag die Prüfungen des Netzwerks, können Peers ihn kopieren, selbst wenn ihre Leser ihn ausblenden. Bei Bitsocial kann jede Community ein anderes [Prüfverfahren](/custom-challenges/) ausführen, bevor ein Beitrag in ihren Feed gelangt. Eine kann ein Captcha verlangen, eine andere eine Liste zugelassener Autoren prüfen. Abgelehnte Beiträge bleiben aus den veröffentlichten Daten dieser Community ausgeschlossen.

### Was muss jeder Leser speichern?

Durch die umfassende Replikation bei Aether kann ein Leser ein anderes Forum mit bereits lokal gespeicherten Daten öffnen. Eine Neuinstallation muss deshalb auch die Aktivitäten vieler Foren nachladen, die der Leser gar nicht abonniert hat.

Ein Bitsocial-Client ruft die Communitys und Threads ab, die der Leser öffnet. Der Community-Knoten und die Peers, die die Inhalte verteilen, liefern sie aus. Jede Community bestimmt ihre Aufbewahrungsregeln selbst. So können ein Imageboard mit kurzlebigen Beiträgen und ein Forum mit jahrelangem Verlauf dasselbe Protokoll verwenden. Für neue Beiträge muss der Community-Knoten erreichbar sein. Siehe [Wo Beiträge gespeichert werden und wie lange sie verfügbar bleiben](/content-persistence/).

## Projektstand

Der letzte Eintrag in Aethers [Änderungsprotokoll für den Desktop-Client](https://getaether.net/docs/changelog/) ist `2.0.0.dev.15` vom November 2020. Der [letzte Commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) im Standardbranch des ursprünglichen Clients stammt vom Juli 2021. Wie viele Peers noch Beiträge austauschen, ist unbekannt.

## Vergleich

| Frage                   | Aether                                                                              | Bitsocial                                                                         |
| ----------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Kategorie               | Peer-to-Peer-Diskussions-App                                                        | Peer-to-Peer-Netzwerk für Communitys                                              |
| Identität               | Schlüsselpaare der Nutzer                                                           | Ed25519-Schlüsselpaare für Nutzer und Communitys                                  |
| Was speichert ein Peer? | Neuere Texte aus allen Foren                                                        | Inhalte der Communitys, in denen er mitliest oder deren Inhalte er verteilt       |
| Veröffentlichung        | Peers tauschen signierte Änderungen direkt aus                                      | Der Community-Knoten nimmt jeden Beitrag an oder lehnt ihn ab                     |
| Spamschutz              | Proof of Work für jede Änderung                                                     | Von der jeweiligen Community gewählte Prüfverfahren                               |
| Moderation              | Öffentliche Aktionen, die Leser lokal außer Kraft setzen können                     | Eigentümer vergeben Rollen und der Community-Knoten setzt Entscheidungen um       |
| Aufbewahrung            | Standardmäßig 180 Tage, abhängig von lokalen Grenzen                                | Jede Community legt ihre eigenen Regeln fest                                      |
| Browser                 | Desktop-Client mit integriertem Peer                                                | Peer-to-Peer-Knoten in einem Browser-Tab                                          |
| Wichtigste Abwägung     | Leser können Moderatoren wählen, aber Peers kopieren auch themenfremde Diskussionen | Leser rufen Inhalte gezielt ab, aber neue Beiträge hängen vom Community-Knoten ab |
