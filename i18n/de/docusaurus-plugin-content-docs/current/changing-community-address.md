---
title: Die Adresse einer Community ändern
description: Was mit vorhandenen Beiträgen und Lesern passiert, wenn eine Community einen Namen bekommt, ihn ändert oder ablegt.
---

# Die Adresse einer Community ändern

Wenn sich die Adresse einer Community ändert, werden ihre Beiträge nicht gelöscht. Wird aber ein Name durch einen anderen ersetzt, werden die Beiträge ausgeblendet, die unter dem alten Namen entstanden sind. Die Community kann dann leer aussehen, obwohl alle Beiträge noch in ihrer Datenbank stehen.

Die Adresse einer Community ist ihr Name, zum Beispiel `cooking.bso`, oder ihr öffentlicher Schlüssel, wenn sie keinen Namen hat. Der öffentliche Schlüssel bleibt immer gleich, egal wie der Name lautet. Den Namen zu ändern und die Adresse zu ändern ist ein und derselbe Vorgang.

## Was mit vorhandenen Beiträgen passiert

| Änderung                                                           | Beiträge von vor der Änderung                                                                                 |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Ersten Namen vergeben: vom öffentlichen Schlüssel zu `cooking.bso` | Bleiben sichtbar                                                                                              |
| Namen ersetzen: von `cooking.bso` zu `recipes.bso`                 | Für `cooking.bso` geschriebene Beiträge werden ausgeblendet                                                   |
| Zum alten Namen zurückkehren: von `recipes.bso` zu `cooking.bso`   | Für `cooking.bso` geschriebene Beiträge erscheinen wieder, für `recipes.bso` geschriebene werden ausgeblendet |
| Namen ablegen: von `cooking.bso` zum öffentlichen Schlüssel        | Bleiben sichtbar                                                                                              |

Ausgeblendete Beiträge zählen auch bei den Antwortzahlen und Statistiken der Community nicht mehr mit. Beiträge aus der Zeit, bevor die Community überhaupt einen Namen hatte, bleiben in jedem Fall sichtbar.

## Warum ein neuer Name alte Beiträge ausblendet

Jeder Beitrag wird von seinem Autor kryptografisch signiert. Die Signatur umfasst auch den Namen der Community, für die er geschrieben wurde. Apps lehnen einen Beitrag ab, der für einen Namen signiert wurde, aber in einer Community mit einem anderen Namen auftaucht. Deshalb lässt der Node der Community diese Beiträge weg.

Der Eigentümer kann die alten Beiträge nicht anpassen, denn nur ihre Autoren können sie signieren. Hat eine Community keinen Namen, gibt es keinen Namen zum Vergleichen. Apps prüfen dann stattdessen ihren öffentlichen Schlüssel.

## Was mit den Lesern passiert

- **Wer die Community über ihren alten Namen öffnet**, macht die Änderung nicht automatisch mit. Die App lehnt Aktualisierungen mit dem neuen Namen ab, und unter dem alten Namen lassen sich keine Beiträge mehr veröffentlichen. Diese Leser müssen die Community über ihren neuen Namen oder ihren öffentlichen Schlüssel öffnen.
- **Wer sie über ihren öffentlichen Schlüssel öffnet**, macht die Änderung automatisch mit.

## Bevor Sie die Adresse ändern

1. **Wählen Sie den Namen früh.** Einen ersten Namen können Sie jederzeit gefahrlos vergeben. Wenn Sie ihn ersetzen, werden alle Beiträge ausgeblendet, die unter ihm entstanden sind.
2. **Lassen Sie den neuen Namen zuerst auf Ihre Community zeigen.** Tragen Sie im `bitsocial`-Eintrag des Namens den öffentlichen Schlüssel der Community ein. Solange der Eintrag nicht stimmt, kann niemand die Community über den neuen Namen öffnen.
3. **Kündigen Sie die neue Adresse an**, solange die Community noch unter der alten gelesen werden kann.
4. **Bleiben Sie Eigentümer des alten Namens.** Sie brauchen ihn, falls Sie zurückwechseln möchten. Außerdem kann ihn so niemand anderes für eine andere Community verwenden.

Die Änderung ist auf dem Node möglich, der die Community hostet, oder über ein Konto mit der Rolle `owner`. Siehe [Rollen und Berechtigungen in Communities](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Wenn Ihre Beiträge verschwunden sind

Wenn die Community nach einem neuen Namen leer aussieht, können Sie die Beiträge auf zwei Wegen zurückholen:

- **Zum alten Namen zurückkehren.** Die Beiträge, die unter ihm entstanden sind, erscheinen wieder. Die Beiträge, die unter dem neueren Namen entstanden sind, werden ausgeblendet.
- **Den Namen ablegen und den öffentlichen Schlüssel verwenden.** Die Beiträge aus allen Namen der Community werden zusammen angezeigt. Die Leser müssen die Community dann über ihren öffentlichen Schlüssel öffnen.

## Umzug von `.eth` zu `.bso`

Dies ist die einzige Adressänderung, die dazu führen kann, dass Beiträge gelöscht werden. `cooking.eth` und `cooking.bso` galten früher als derselbe Name. Heute sind es getrennte Namen, die verschiedenen Eigentümern gehören können.

Wenn eine Community zum ersten Mal mit pkc-js 0.0.169 oder neuer startet, läuft eine einmalige Aktualisierung der Datenbank. Sie entfernt dauerhaft alle Beiträge, die für einen `.eth`-Namen geschrieben wurden, der nicht der aktuelle Name der Community ist, samt allen Antworten darunter.

Der Node löscht seine eigene Sicherungskopie, sobald die Aktualisierung erfolgreich war. Wenn Sie eine Kopie dieser Beiträge behalten möchten, stoppen Sie den Node und kopieren Sie die Datenbank der Community vor der Aktualisierung selbst.

Die Aktualisierung entfernt auch Bearbeitungen und Moderationsmaßnahmen, die unter diesen Namen vorgenommen wurden, einschließlich Sperren von Autoren. Prüfen Sie danach Ihre Sperren und verhängen Sie sie bei Bedarf erneut.

Spätere Namensänderungen lösen diese Löschung nicht noch einmal aus.

## Technische Referenz

Die genauen Regeln, einschließlich der Fehlercodes und der Prüfung der Einträge, stehen in der Dokumentation von pkc-js zu [Namen und Adressen](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
