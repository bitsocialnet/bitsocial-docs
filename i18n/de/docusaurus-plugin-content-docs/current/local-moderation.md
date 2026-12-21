---
title: Lokale Moderation, keine globalen Sperren
description: Was Bitsocial meint, wenn es heißt, dass Moderation lokal bleibt.
---

# Lokale Moderation, keine globalen Sperren

Bitsocial ist nicht moderationsfrei. Es handelt sich um eine Moderation ohne Superadministrator auf Protokollebene.

Gemeinschaftseigentümer legen immer noch Regeln für ihre eigenen Räume fest. Apps entscheiden immer noch, was sie indizieren, bewerten oder hervorheben. Was Bitsocial nicht beinhaltet, ist eine globale Autorität, die eine Community beschlagnahmen oder eine Identität aus dem Netzwerk selbst löschen kann.

Eine ausführlichere Anleitung in einfacher englischer Sprache zu Community-Eigentümern, Veröffentlichungen, Herausforderungen und Moderatorunterschriften finden Sie hier [Eine vollständige Erklärung des Bitsocial-Protokolls für Laien](./layman-protocol-explanation.md).

## So funktioniert Moderation

- Ein Community-Eigentümer kann diese Community moderieren
- Eine App kann auswählen, was sie indiziert oder anzeigt
- Ein Benutzer kann zu einer anderen Community oder einer anderen App wechseln

Wenn eine App Sie herausfiltert, kann eine andere App Sie dennoch anzeigen. Wenn eine Community Sie ablehnt, kann eine andere Community Sie akzeptieren oder Sie können eine eigene Community gründen.

![Ein publizierter Beitrag — App A → Weggefiltert, App B → Sichtbar](/img/diagrams/local-moderation.svg)

## Rollen und Berechtigungen in der Community

Die Werte `owner`, `admin` und `moderator` in `community.roles` verleihen tatsächliche Rechte innerhalb einer einzelnen Community. Mit pkc-js 0.0.101 prüft der Knoten über Pubsub empfangene signierte Veröffentlichungen wie folgt.

| Aktion                                                                                           | Moderator | Administrator | Eigentümer |
| ------------------------------------------------------------------------------------------------ | --------- | ------------- | ---------- |
| Inhalte moderieren, etwa Beiträge entfernen, Threads sperren und ausstehende Beiträge freigeben  | Ja        | Ja            | Ja         |
| Öffentliche Eigenschaften wie Titel, Beschreibung, Regeln und Funktionen bearbeiten              | Nein      | Ja            | Ja         |
| `community.roles` ändern                                                                         | Nein      | Nein          | Ja         |
| Das alte Feld `address` bearbeiten                                                               | Nein      | Nein          | Ja         |
| Private Einstellungen `community.settings` einschließlich der Challenge-Konfiguration bearbeiten | Nein      | Nein          | Nein       |

Die Moderation nutzt `createCommentModeration()`, öffentliche Änderungen an der Community nutzen `createCommunityEdit()`. Beide sind signierte Veröffentlichungen und durchlaufen das Challenge-Verfahren der Community. Eine Rolle befreit nicht automatisch von Challenges. Der Knotenbetreiber kann Ausnahmen für bestimmte Rollen festlegen.

Die Rollenprüfung authentifiziert den Unterzeichner. Ein Rolleneintrag kann eine aus einem Schlüssel abgeleitete Autorenadresse oder eine Domain verwenden. Die Domain muss dem angegebenen Autorennamen entsprechen und zum Signaturschlüssel auflösen. Die bloße Angabe einer Adresse verleiht keine zugehörigen Rechte.

### Öffentliche Rollen und Kontrolle über das Hosting

Private Einstellungen `community.settings` werden mit `community.edit()` auf dem Hostknoten geändert, lokal oder über privilegierten RPC-Zugriff auf diesen Knoten. Dazu gehört die tatsächliche Challenge-Konfiguration. Der öffentliche Eintrag `community.challenges` beschreibt nur die konfigurierten Challenges. Selbst ein Konto mit der Rolle `owner` kann keine privaten Einstellungsänderungen über Pubsub veröffentlichen.

Die Rolle `owner` allein gibt weder den privaten Schlüssel der Community noch Zugang zum Hostknoten. Auch das Starten, Stoppen oder Löschen der gehosteten Community gehört zur Knotenverwaltung. Die lokalen Bearbeitungsrechte des Betreibers sind unabhängig vom Eintrag des ausgewählten Kontos in `community.roles`. Zur Schlüsselkontrolle siehe [Identität und Eigentum an Communitys](./identity-and-ownership.md).

Die Beschränkung auf den Eigentümer betrifft bestimmte Felder, nicht alle potenziell zerstörerischen Änderungen. In 0.0.101 erfasst die ausdrückliche Prüfung `roles` und das alte Feld `address`, aber nicht das neuere öffentliche Feld `name`. Sie garantiert somit nicht, dass nur der Eigentümer alle identitätsbezogenen Eigenschaften ändern darf.

### Implementierung und Geschichte

Die [Berechtigungsprüfungen in pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) und [Tests für Community-Änderungen](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) legen diese Grenzen fest. Rinse12 unterschied bereits in den [Tests vom Dezember 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) die drei Rollen und bestätigte in [Issue Nr. 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) die Umsetzung der Fernbearbeitung von Communitys.

## Was Bitsocial vermeidet

Bitsocial vermeidet den bekannten Plattformengpass, an dem ein Unternehmen Folgendes kontrolliert:

- der soziale Graph
- die Moderationsdatenbank
- die Entdeckungsoberfläche
- der Konto-Namespace

Dieser zentrale Punkt ist es, der aus einer produktpolitischen Entscheidung ein netzwerkweites Verbot macht.

## Der praktische Kompromiss

Lokale Moderation bedeutet nicht, dass jede App gleich aussieht. Das bedeutet, dass die Folgen der Moderation begrenzt bleiben:

- Innerhalb dieser Community gelten Community-Regeln
- App-Regeln gelten innerhalb dieser App
- beides wird nicht automatisch zum Protokollgesetz

Das ist es, was „keine globalen Verbote“ zu bewahren versucht.
