---
title: "Bitsocial und ZeroNet"
description: "ZeroNet und sein Forum ZeroTalk im Vergleich mit Bitsocial. Wie Peers Inhalte bereitstellen, wer Beiträge veröffentlichen darf, wie der Spamschutz funktioniert und was passiert, wenn der Betreiber offline geht."
---

# Bitsocial und ZeroNet

Bei [ZeroNet](https://github.com/HelloZeroNet/ZeroNet) laden Besucher einer Website deren Dateien voneinander herunter und stellen sie dem nächsten Besucher zur Verfügung. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) ist ein darauf aufbauendes Forum mit Diskussionssträngen, Antworten und positiven Bewertungen, ähnlich wie [Seedit](/apps/seedit/).

Sowohl bei ZeroTalk als auch bei Bitsocial können Leser dazu beitragen, dass eine Diskussion online bleibt. Was passiert, wenn der Knoten des Betreibers offline geht? Bei ZeroTalk können bereits berechtigte Autoren weiter über andere Peers veröffentlichen. Bei Bitsocial können Leser weiterhin Kopien bereitstellen, doch neue Antworten müssen warten, bis der Community-Knoten wieder erreichbar ist.

## So funktioniert ZeroNet

- **Websites.** Die Adresse einer Website leitet sich von einem öffentlichen Schlüssel ab. Der Betreiber signiert eine Datei namens `content.json`, die alle Dateien der Website und ihre Hashwerte auflistet. Bevor Peers ein Update akzeptieren, prüfen sie die Signatur und die Hashwerte. ZeroNet verwendet die Adress- und Signaturformate von Bitcoin, ohne Websites oder Updates auf der Bitcoin-Blockchain zu speichern. Siehe die [FAQ zu ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Peer-Suche.** Der lokale ZeroNet-Client fragt bei BitTorrent-Trackern nach Peers, die die Website bereitstellen. Von diesen lädt er die Dateien herunter, liefert sie an andere Besucher aus und ruft bei Aktualisierungen der Website die Änderungen ab. Der Browser öffnet die Weboberfläche des lokalen Clients.
- **Mehrere Autoren.** Der Betreiber kann weiteren Schlüsseln erlauben, Dateien in bestimmten Verzeichnissen zu signieren. Die [Regeln der Website für Nutzerinhalte](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) können Dateinamen und -größen einschränken, zulässige Zertifikatsaussteller festlegen und einzelne Autoren sperren.
- **Forenbeiträge.** Bei [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) hat jeder Autor ein Verzeichnis mit einer Datei namens `data.json`. Verfasst jemand eine Antwort, [schreibt und veröffentlicht der Client die Änderung](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Peers können Signatur und Zertifikat des Autors selbst anhand der Forenregeln prüfen.

## Unterschiede

### Wer nimmt eine Antwort an?

![ZeroTalk — Autor → Signierte Datei → Peers prüfen. Bitsocial — Autor → Signierte Antwort → Knoten prüft.](/img/diagrams/zeronet.svg)

Der Betreiber eines ZeroTalk-Forums legt die Regeln im Voraus fest. Sobald ein Autor ein Zertifikat von einem zugelassenen Aussteller hat, müssen weder der Aussteller noch der Betreiber jede einzelne Antwort signieren. Peers, denen die Regeln der Website vorliegen, können die neue Datei des Autors direkt annehmen. Der Betreiber bestimmt weiterhin über Änderungen an der Website selbst und darüber, welchen Ausstellern sie vertraut.

Bei Bitsocial signiert der Autor die Antwort und sendet sie an den Community-Knoten. Dieser prüft die Veröffentlichung, führt das Prüfverfahren der Community aus und entscheidet, ob er die Antwort aufnimmt. Andere Peers können das Ergebnis verbreiten. Wer die Inhalte einer Community verteilt, ist dadurch aber nicht befugt, in ihrem Namen Beiträge anzunehmen. Siehe [Peer-to-Peer-Protokoll](/peer-to-peer-protocol/).

### Spamschutz

Die [Beispielkonfiguration von ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) akzeptiert Zertifikate von `zeroid.bit` und `kxoid.bit` und sieht standardmäßig 20.000 Byte pro Autor vor. Die Regeln können einzelnen Autoren mehr Platz einräumen oder sie ganz ausschließen. Neulinge brauchen einen Aussteller, dem die Website vertraut, selbst wenn viele Peers das Forum bereitstellen. Andere ZeroNet-Websites können eigene Regeln wählen.

Bitsocial-Nutzer können lokal ein Schlüsselpaar erzeugen. Jeder Community-Betreiber kann eigenen Code ausführen, bevor er einen Beitrag annimmt. So kann eine Community beim ersten Beitrag ein Captcha verlangen und bei wiederkehrenden Autoren darauf verzichten. Siehe [Individuelle Verfahren zum Spamschutz](/custom-challenges/).

### Was bleibt online?

Ein ZeroNet-Peer behält eine lokale Kopie der Website samt dem Code für die Anzeige. Besucher können heruntergeladene Seiten offline wieder öffnen. Neue Besucher brauchen weiterhin einen erreichbaren Peer, der die Dateien hat.

Bei Bitsocial sind Community und App voneinander getrennt. [5chan](/apps/5chan/) und Seedit können dieselbe Community unterschiedlich darstellen. Fällt der Community-Knoten aus, können Peers die zuletzt veröffentlichte Version bereitstellen, solange ihr signierter Datensatz gültig ist. Auch nach dessen Ablauf kann ein Leser mit der Inhaltskennung eines Beitrags diesen noch abrufen, wenn ein Peer ihn gespeichert hat. Siehe [Wo Beiträge gespeichert werden und wie lange sie verfügbar bleiben](/content-persistence/).

### Browser

Bei der üblichen Einrichtung von ZeroNet läuft ein separater Client auf dem Rechner des Besuchers. Bitsocial-Apps können einen Peer-to-Peer-Knoten direkt in einem Browser-Tab ausführen. Am Desktop können Nutzer außerdem helfen, die Inhalte der Communitys zu verteilen, in denen sie mitlesen. Siehe [Peer-to-Peer im Browser](/browser-p2p/).

## Projektstand

Der [letzte Commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) im Standardbranch des ursprünglichen ZeroNet-Repositorys stammt vom 25. Januar 2021. Dieser Vergleich behandelt den damaligen Client und das ursprüngliche ZeroTalk-Beispiel. Forks wie [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) haben eine eigene Entwicklungsgeschichte.

## Vergleich

| Frage                    | ZeroNet und ZeroTalk                                                                                          | Bitsocial                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Kategorie                | Peer-to-Peer-Websites einschließlich Foren                                                                    | Peer-to-Peer-Netzwerk für Communitys                                       |
| Identität                | Schlüssel der Website und bei ZeroTalk zertifizierte Autorenschlüssel                                         | Ed25519-Schlüsselpaare für Nutzer und Communitys                           |
| Speicherort der Beiträge | Dateien der Autoren, die von den Peers der Website kopiert werden                                             | Community-Knoten und Peers, die seine Inhalte verteilen                    |
| Wer nimmt Beiträge an?   | Jeder Peer prüft die signierten Regeln der Website                                                            | Der Community-Knoten                                                       |
| Spamschutz               | Zugelassene Aussteller, Dateibeschränkungen und Sperren bei ZeroTalk                                          | Jede Community wählt ihre eigenen Prüfverfahren                            |
| Betreiberknoten offline  | Zertifizierte Autoren können weiter über Peers veröffentlichen                                                | Peers können Kopien bereitstellen, aber neue Beiträge müssen warten        |
| Browser                  | Weboberfläche eines lokalen Clients                                                                           | Peer-to-Peer-Knoten in einem Browser-Tab                                   |
| Wichtigste Abwägung      | Veröffentlichen geht auch ohne den Betreiber, aber Neulinge sind auf einen zugelassenen Aussteller angewiesen | Flexible Prüfungen pro Beitrag, aber der Community-Knoten muss online sein |
