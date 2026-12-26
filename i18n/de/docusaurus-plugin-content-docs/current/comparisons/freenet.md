---
title: "Bitsocial und Freenet"
description: "Freenet und seine Chat-App River im Vergleich mit Bitsocial. Wie sich Hosting, Moderation und Datenschutz unterscheiden und wer Nachrichten annehmen kann, wenn der Gründer eines Raums offline ist."
---

# Bitsocial und Freenet

[Freenet](https://freenet.org/) ist ein Peer-to-Peer-Netzwerk zum Ausführen von Anwendungen. In seiner Gruppenchat-App [River](https://github.com/freenet/river) hat jeder Raum einen Eigentümer, Mitglieder und Regeln. Freenet-Peers speichern den Raum und prüfen neue Nachrichten. So können Mitglieder weiterreden, wenn der Gründer offline ist. Auch bei Bitsocial können viele Peers die Beiträge einer Community bereitstellen, aber nur der eigene Knoten der Community kann einen neuen Beitrag annehmen. **Bitsocial hat das bewusst so gestaltet, damit jede Community jede Spamprüfung einsetzen kann, die sich programmieren lässt.**

![River-Peers prüfen Nachrichten, während der Eigentümer offline ist. Der Bitsocial-Knoten führt die eigenen Prüfungen der Community aus. Fällt er aus, pausiert die Veröffentlichung. Peers können weiter Kopien bereitstellen.](/img/diagrams/freenet.svg)

Zwei Projekte haben den Namen Freenet verwendet. Diese Seite behandelt das ursprünglich Locutus genannte Netzwerk, das 2023 den Namen Freenet annahm. Das ältere Netzwerk für anonymes Veröffentlichen besteht unter dem Namen [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html) weiter.

## So funktioniert Freenet

- **Verträge.** Eine App definiert ihre Daten und die Regeln für Änderungen in einem kleinen WebAssembly-Programm, dem sogenannten Vertrag. Peers, die Kopien speichern, führen denselben Code aus, um Updates zu prüfen und zusammenzuführen. Freenet hat keine Blockchain. Eine Änderung in einem Raum erfordert keine Zustimmung des übrigen Netzwerks. Siehe [So funktioniert River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Räume.** Jeder River-Raum hat einen eigenen Vertrag. Er enthält die vom Eigentümer signierten Einstellungen, die Mitgliederliste, Sperren und eine begrenzte Anzahl neuerer Nachrichten. Die [Nachrichtenprüfungen](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verifizieren jede Nachricht anhand des Schlüssels ihres Autors. Ein Nutzer hat in jedem Raum eine eigene Identität.
- **Beitritt.** Mitglieder können andere Personen einladen. Eigentümer öffentlicher Räume können außerdem den [offenen Beitritt](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91) aktivieren. Neulinge können dann mit einem Arbeitsnachweis (Proof of Work) vorläufig beitreten. Der Raum speichert nur eine begrenzte Zahl vorläufig zugelassener Autoren und ihrer Nachrichten.
- **Moderation.** Die Einladungen bilden einen Baum mit dem Eigentümer an der Spitze. Lädt ein Mitglied einen Freund ein, der dann zwei weitere Personen einlädt, kann das erste Mitglied jede dieser drei Personen sperren. River nennt das [Moderation anhand des Einladungsbaums](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Unterschiede

### Was passiert, wenn der Host offline geht?

Angenommen, der Gründer eines Raums schaltet seinen Laptop übers Wochenende aus. Wer dem River-Raum bereits angehört, kann weiterhin Nachrichten senden. Solange Peers den Raum gespeichert haben, können sie selbst die Signatur des Mitglieds prüfen und die Raumregeln anwenden. Für Änderungen an Einstellungen, die dem Eigentümer vorbehalten sind, ist weiterhin seine Signatur nötig.

Auch bei Bitsocial kann der Eigentümer seinen Laptop ausgeschaltet lassen, wenn er den Community-Knoten anderswo betreibt. Fällt der Knoten selbst aus, ist in der Community nur noch Lesen möglich. Peers können die zuletzt veröffentlichte Version weiter bereitstellen, solange ihr signierter Datensatz gültig ist. Sie können weder den Datensatz erneuern noch Antworten annehmen. Siehe [Wo Beiträge gespeichert werden und wie lange sie verfügbar bleiben](/content-persistence/).

### Wer kann die Regeln fürs Veröffentlichen ändern?

Der Eigentümer eines River-Raums kann die im Vertrag vorgesehenen Einstellungen ändern, etwa die Zahl der aufzubewahrenden Nachrichten. Eine neue Möglichkeit zum Beitritt einzuführen, ist aufwendiger. Jeder Peer, der die Raumdaten validiert, muss dieselben Nachweise prüfen können. Daher muss der Vertrag festlegen, wie diese Prüfung erfolgt.

Wer eine Bitsocial-Community betreibt, kann das [Prüfverfahren](/custom-challenges/) auf dem Community-Knoten ändern. Zum Beispiel kann [SpamBlocker](../anti-spam/spamblocker.md) eine Antwort durchlassen, ohne das Gespräch zu unterbrechen, und jemanden, der immer wieder denselben Link postet, zum Lösen eines CAPTCHAs auffordern. Der Dienst kann seine Spamerkennung ändern, ohne dass jeder Peer wissen muss, wie sich der Risikowert berechnet.

**Warum pausiert die Veröffentlichung, wenn der Knoten offline ist?** Ein Peer kann die Signatur eines gestrigen Beitrags prüfen. Ob die heutige Antwort eine interne Spamprüfung besteht, kann er nicht entscheiden. Eine Freenet-App könnte eine signierte Freigabe von einem Dienst verlangen. Dann müsste aber auch dieser Dienst für jede neue Freigabe online sein.

So können Bitsocial-Communitys mit dem Web2 Schritt halten, wenn Spammer ihre Taktik ändern. Betreiber können die Prüfungen verbessern und ehrlichen Nutzern Aufwand ersparen, ohne das Protokoll zu aktualisieren.

### Wer entscheidet, welche Antworten auf deinem Profil erscheinen?

In River können Peers prüfen, ob die Nachricht eines Mitglieds den Raumregeln entspricht. Auf Bitsocial kann sogar das Profil einer einzelnen Person eine Community sein. Wenn du auf deinem Profil Antworten zulässt, wählst du laut dem Entwurf von [BSIP-14](https://bsips.bitsocial.net/bsip-14/) selbst die Prüfungen aus. Dein Profilknoten kann auch dann Antworten annehmen, wenn dein Handy ausgeschaltet ist. Geht der Knoten offline, kann niemand mehr eine Antwort hinzufügen.

### Mitgliedschaft und Datenschutz

Wer die Adresse eines öffentlichen River-Raums kennt, kann mitlesen. Zum Schreiben ist eine Aufnahme erforderlich. In privaten Räumen verschlüsselt River die Nachrichten, den Raumnamen und die Spitznamen der Mitglieder. Peers, die den Raum speichern, sehen weiterhin die Mitgliederzahl, wer wen eingeladen hat und wann Nachrichten ungefähr gesendet wurden. Siehe [Rivers Datenschutzmodell](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocial-Communitys sind öffentlich. Leser können sie in einer App abonnieren, ohne in eine Mitgliederliste aufgenommen zu werden. Autoren können sofort versuchen, etwas zu veröffentlichen. Auch wenn nur Autoren auf einer Zulassungsliste schreiben dürfen, macht die Community angenommene Beiträge für alle lesbar. Der Eigentümer vergibt [Moderatorenrollen](/local-moderation/) unabhängig davon, wer jemanden in die Community gebracht hat.

### Browser

Die Weboberfläche von River kann sich mit einem [lokalen Freenet-Peer](https://freenet.org/quickstart/) verbinden. Die [Online-Demo](https://freenet.org/try/) erspart die Installation, indem sie einen vom Freenet-Team betriebenen Peer nutzt. In diesem Fall hostet der Betreiber auch die Sitzung des Nutzers.

Eine Bitsocial-App kann den Peer in einem normalen Browser-Tab ausführen. Sie kann Beiträge von anderen Peers abrufen und über Pubsub direkt in der Community veröffentlichen. Siehe [Peer-to-Peer im Browser](/browser-p2p/).

## Vergleich

| Frage                    | Freenet und River                                                                  | Bitsocial                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Kategorie                | Peer-to-Peer-Plattform für Anwendungen mit Gruppenchat-App                         | Peer-to-Peer-Netzwerk für Communitys                                                     |
| Identität                | Ein eigener Mitgliedsschlüssel pro River-Raum                                      | Nutzerschlüsselpaare, die in mehreren Communitys verwendbar sind                         |
| Speicherort der Beiträge | Neuere Nachrichten in den von Freenet-Peers replizierten Raumdaten                 | Community-Knoten und Peers, die seine Inhalte verteilen                                  |
| Wer nimmt Updates an?    | Peers, die den Vertrag des Raums ausführen                                         | Der Community-Knoten                                                                     |
| Gründer offline          | Mitglieder können weiterchatten, solange Peers den Raum hosten                     | Veröffentlichen bleibt möglich, wenn der Community-Knoten online bleibt                  |
| Spamschutz               | Einladungen oder Proof of Work und Beschränkungen für vorläufige Mitglieder        | Jede Community wählt ihre eigenen Prüfverfahren                                          |
| Moderation               | Mitglieder können jeden in ihrem Zweig des Einladungsbaums sperren                 | Eigentümer vergeben Moderatorenrollen                                                    |
| Datenschutz              | Öffentliche Räume und verschlüsselte private Räume                                 | Öffentliche Communitys                                                                   |
| Browser                  | Weboberfläche mit Verbindung zu einem lokalen oder extern gehosteten Peer          | Peer-to-Peer-Knoten in einem Browser-Tab                                                 |
| Wichtigste Abwägung      | Kein eigener Host pro Raum nötig, aber Peers müssen dieselben Regeln prüfen können | Individuelle Prüfungen pro Beitrag, aber die Community braucht einen erreichbaren Knoten |
