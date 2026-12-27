---
title: Hardwareanforderungen
description: "Was ein Bitsocial-Vollknoten braucht, vom Profil oder wenigen Boards auf einem Raspberry Pi bis zur Community mit einer Million Kommentaren."
---

# Hardwareanforderungen

Ein Bitsocial-Vollknoten besteht aus zwei Prozessen, einem [Kubo](https://github.com/ipfs/kubo)-Daemon (IPFS) und einem Node.js-Prozess für das Protokoll. [`bitsocial-cli`](/developer-tools/cli/) und die Desktop-Apps von [5chan](/apps/5chan/) und [Seedit](/apps/seedit/) starten beide, egal ob der Knoten ein Profil, einige Boards oder eine große Community hostet.

Er braucht deutlich weniger Ressourcen als ein typischer IPFS-Knoten. Inhalte bestehen nur aus Text, jeder Knoten speichert nur seine eigenen Communitys und die Knoten finden sich über HTTP-Tracker statt über die IPFS-DHT.

## Überblick

| Gehostete Inhalte                                                        | RAM   | CPU                | Speicher                                    | Beispiele                                              |
| ------------------------------------------------------------------------ | ----- | ------------------ | ------------------------------------------- | ------------------------------------------------------ |
| Ein [Profil](#profiles-and-desktop-apps) oder wenige kleine Communitys   | 2 GB  | 2 Kerne, 64 Bit    | 16 GB, möglichst SSD                        | Raspberry Pi 4 oder 5 (mindestens 2 GB), kleinster VPS |
| Dutzende Boards oder eine Community mit Zehntausenden Kommentaren        | 4 GB  | 4 Kerne            | 64-GB-SSD                                   | Raspberry Pi 5 (4 oder 8 GB) mit SSD, kleiner VPS      |
| Eine Community mit mehreren Hunderttausend bis einer Million Kommentaren | 16 GB | Mindestens 4 Kerne | NVMe-SSD, etwa 20 GB pro Million Kommentare | Desktop, Mini-PC oder mittelgroßer VPS                 |

Die [Desktop-Apps](#profiles-and-desktop-apps) nutzen denselben Knoten. Für ihre Communitys gilt daher dieselbe Tabelle. Diese Richtwerte beruhen auf den folgenden Messungen und enthalten Reserven für das Betriebssystem und die erste Veröffentlichung nach einem Neustart, wenn die Last am höchsten ist.

## Warum dieser Knoten weniger braucht als ein typischer IPFS-Knoten

Die README von Kubo empfiehlt mindestens 6 GB RAM und 2 CPU-Kerne. Viel davon benötigt die Amino-DHT für die Routingtabelle und das erneute Ankündigen jedes gespeicherten Blocks. Kubo schätzt den Bedarf auf etwa 1 GiB RAM pro 20 Millionen Einträge. Bitsocial kommt ganz ohne DHT aus.

- **Tracker statt DHT.** Bitsocial konfiguriert Kubo so, dass Suchanfragen und Ankündigungen nur an HTTP-Tracker gehen (`bitsocial-cli` liefert standardmäßig sechs mit). Community-Datensätze laufen über Pubsub. Die DHT-Routingtabelle und der Durchlauf zur erneuten Ankündigung in der DHT entfallen. Tracker speichern Ankündigungen 24 Stunden, also erneuert der Knoten sie. Siehe [Peer-to-Peer-Protokoll](/peer-to-peer-protocol/).
- **Nur Text.** Ein Beitrag enthält bis zu 40 KB signierten Text. Bilder und Videos sind externe Links. Der Knoten speichert und liefert keine Medien.
- **Nur eigene Communitys.** Der Knoten speichert die gehosteten Communitys, nicht das gesamte Netzwerk. Jede Community legt ihre [Aufbewahrungsfrist](/content-persistence/) für alte Beiträge selbst fest.
- **Alte Seiten entfernen.** Jedes Update schreibt die Seiten einer Community neu. `bitsocial-cli` startet stündlich Kubos Garbage Collection, um alte Seiten zu löschen.

## Messwerte

Die Werte stammen vom Hauptknoten des Bitsocial-Teams und vom Test eines großen Boards in [pkc-js](https://github.com/pkcprotocol/pkc-js), der Protokollbibliothek aller Knoten. Die Empfehlungen für den Raspberry Pi beruhen auf diesen Speicherwerten. Direkte Messungen am Pi stehen noch aus.

| Knoten                                                                | Node.js-Speicher                  | Kubo-Speicher | Festplatte                                                     |
| --------------------------------------------------------------------- | --------------------------------- | ------------- | -------------------------------------------------------------- |
| Hauptknoten, 75 Communitys, drei Tage nach Neustart                   | Etwa 630 MB plus etwa 115 MB Swap | Etwa 205 MB   | Nicht gemessen                                                 |
| Test, 2.000 Threads und 62.298 Kommentare, erste Veröffentlichung     | Spitze 1,66 GB                    | Spitze 210 MB | Nicht gemessen                                                 |
| Test, 33.000 Threads und 1.020.719 Kommentare, erste Veröffentlichung | Spitze 6,4 GB                     | Spitze 914 MB | SQLite 1,9 GB, Kubo-Repository bis 15,5 GB vor der Bereinigung |

![Speicherspitze beim ersten Publizieren — 62.298 Kommentare (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 Kommentare (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

Im Oktober 2026 dauerten die ersten beiden Veröffentlichungszyklen mit Kubo 0.43.1 und Node.js 22 bei 62.298 Kommentaren 19,7 und 3,7 Sekunden. Bei einer Million waren es 18,9 und etwa 5 Minuten. Nach dem Start fügt der Knoten alle Kommentare erneut in Kubo ein und erstellt alle Seiten neu. Nach dieser Spitze sinkt der Speicherverbrauch.

## CPU

Für kleine Knoten reichen zwei 64-Bit-Kerne, da Kubo und Node.js parallel arbeiten. Eine schnellere CPU verkürzt vor allem die Zeit, bis Leser neue Beiträge sehen. Bei einer Million Kommentaren dauerte jeder Zyklus Minuten. Dafür eignen sich Desktop, Mini-PC oder VPS besser als ein Raspberry Pi.

## Speicherplatz

Der Platzbedarf wächst mit der Anzahl gespeicherter Kommentare.

- **SQLite.** Eine Datenbank pro Community, etwa 2 KB pro Kommentar.
- **Kubo.** Das Repository enthält Kommentare, aktuelle Seiten und bis zur nächsten stündlichen Bereinigung auch die vorherigen Seiten.

Plane etwa 20 GB pro Million Kommentare inklusive Spitzen ein. Ein Board, das alte Threads löscht (bei 5chan standardmäßig nach 48 Stunden), bleibt auch bei hoher Aktivität klein.

Nutze eine SSD. Die ständigen kleinen, verteilten Schreibzugriffe von SQLite und Kubo sind auf microSD-Karten langsam und verschleißen sie. Schließe am Raspberry Pi eine USB-3-SSD an oder boote davon. Am Pi 5 geht auch ein NVMe-HAT.

## Netzwerk und Verfügbarkeit

- **Bandbreite.** Jeder dauerhaft aktive Breitbandanschluss reicht. Übertragen wird Text in Form von signierten Beiträgen, Stimmen und Beitragsseiten. Der Upload zählt mehr, weil Leser Seiten vom Knoten abrufen. Mit wachsender Community teilen Leser und [Seeder](/content-persistence/#who-keeps-posts-online) die Last.
- **Verfügbarkeit.** Nur ein aktiver Knoten beantwortet Challenges und nimmt neue Beiträge an. Nutze einen ständig laufenden Rechner.
- **Erreichbarkeit.** Prüfe mit `bitsocial reachability status` (`bitsocial-cli` ab 0.19.123), ob Desktop-Knoten und Browser eine Verbindung herstellen können. `bitsocial reachability setup` richtet hinter einem Router Portweiterleitungen per UPnP ein und besorgt ein von Browsern anerkanntes Zertifikat. Auch Seeder machen Communitys hinter Heimroutern im Browser erreichbar.

## Betriebssystem

- Linux, macOS oder Windows mit 64 Bit. Auf dem Raspberry Pi nutze Raspberry Pi OS mit 64 Bit.
- Installiere `bitsocial-cli` mit npm unter [einer unterstützten Node.js-Version](https://github.com/bitsocialnet/bitsocial-cli#readme) (ab 22.23.5 bei 22.x, ab 24.22.3 bei 24.x oder ab 26.15.1). Das Docker-Image unterstützt `linux/amd64` und `linux/arm64`. Siehe [Bitsocial CLI](/developer-tools/cli/).

## Profile und Desktop-Apps {#profiles-and-desktop-apps}

- **Profile.** Laut Entwurf [BSIP-14](https://bsips.bitsocial.net/bsip-14/) ist ein Profil eine normale Community, in der nur der Autor veröffentlicht. Als kleinste hostbare Einheit fällt es unter die erste Tabellenzeile. Der Wechsel von einem gehosteten RPC zum eigenen Profilknoten auf einem Raspberry Pi ist der von Bitsocial vorgesehene [Ausstiegsweg](/flagship-bitsocial-app/#non-custodial-rpc).
- **Desktop-Apps.** Die Apps von 5chan und Seedit enthalten Kubo und führen denselben Knoten mit demselben Tracker-Routing aus. Solange sie laufen, verteilen sie die geöffneten Communitys und brauchen für das Fenster etwas mehr Speicher als `bitsocial-cli`. Eine dort gehostete Community ist nur bei geöffneter App online. Wenn andere darauf angewiesen sind, nutze `bitsocial-cli` auf einem ständig laufenden Rechner.
