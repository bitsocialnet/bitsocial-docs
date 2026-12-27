---
title: Benutzerdefinierte Anti-Spam-Herausforderungen
description: "Wie Bitsocial-Communitys ihren Spamschutz laufend verbessern und dabei den Aufwand beim Posten verringern können."
---

# Benutzerdefinierte Anti-Spam-Herausforderungen

Du tippst auf **Posten** und deine Antwort geht durch. Vielleicht hast du gerade eine Spamprüfung bestanden, ohne ein CAPTCHA zu sehen.

Eine **Challenge** ist eine Prüfung, die eine Community durchführt, bevor sie einen Beitrag, eine Antwort oder eine Stimme annimmt. **Jede Community kann jede Prüfung einsetzen, die sich programmieren lässt.** Ihr Knoten kann das Alter eines Kontos, den Ruf, die IP-Adresse oder eine Liste zugelassener Nutzer prüfen. Er kann einen Einladungscode, eine SMS-Bestätigung, eine kleine Zahlung oder einen Nachweis über den Besitz eines Tokens verlangen. Auch mehrere Prüfungen lassen sich kombinieren.

## Wie SpamBlocker dir einen Schritt ersparen kann

Stell dir vor, du meldest dich an, um deine erste Antwort in einer Community zu posten, die [SpamBlocker](./anti-spam/spamblocker.md) nutzt. Ein paar Minuten später antwortest du erneut. SpamBlocker prüft die neue Antwort und kann deine vorherige Anmeldung anrechnen. Reicht das aus, kannst du ohne weitere Rückfrage weiterschreiben.

![SpamBlocker prüft beide Antworten. Bei der ersten meldest du dich an, die nächste geht ohne Rückfrage durch.](/img/diagrams/spamblocker-replies.svg)

Die Community legt fest, wann sie eine Bestätigung verlangt. Beiträge mit geringem Risiko können automatisch durchgehen. Wer in kurzer Zeit mehrfach denselben Link postet, muss vielleicht ein CAPTCHA lösen oder sich anmelden. Wahrscheinlichen Spam kann die Community direkt ablehnen. Ihre Regeln für bestimmte Verbindungen können auch bei niedrigem Risikowert eine Anmeldung verlangen.

## Wer kann auf deine Beiträge antworten?

Laut dem Entwurf von [BSIP-14](https://bsips.bitsocial.net/bsip-14/) ist dein Profil eine Community, in der nur du einen Thread starten kannst. Standardmäßig können andere dort nicht antworten. Wenn du Antworten zulässt, **entscheidest du, wie dein Profil sie prüft**.

Seedit erstellt derzeit Profile, auf denen nur der Inhaber schreiben kann. Stell dir vor, zwei Personen nutzen eine App, die Antworten auf Profilen unterstützt. Maya nutzt SpamBlocker, damit regelmäßige Teilnehmer antworten können, ohne sich erneut anzumelden. Leo lässt nur Antworten von Personen auf seiner Freigabeliste zu. Beide können ihre eigenen Regeln unabhängig voneinander ändern.

Diese Regeln gelten für die Diskussion auf deinem Profil. Wenn du dort eine Kopie eines Forenbeitrags teilst, gelten für den ursprünglichen Thread weiterhin die Regeln des Forums.

## Warum der Community-Knoten online sein muss

Peers können Kopien angenommener Beiträge verteilen. Nur der Knoten der Community kann neue Beiträge annehmen. Ist er offline, **pausiert die Veröffentlichung**. Ein Peer mit einer Kopie der Diskussion darf die Prüfung weder überspringen noch durch seine eigene ersetzen.

So kann der Betreiber interne Informationen wie den Verlauf der letzten Versuche verwenden, ohne sie mit allen Peers zu teilen. Jede Community entscheidet selbst, welchen Diensten sie vertraut und was sie von ihren Autoren verlangt.

![Gleicher Autor — Community A → Captcha lösen, Community B → Code eingeben](/img/diagrams/custom-challenges.svg)

## Mit dem Web2 Schritt halten

Wenn Spammer die Taktik wechseln, kann eine Web2-Plattform ihre Erkennung anpassen. Eine Bitsocial-Community hat dieselbe Freiheit. Sie könnte anfangen, auf wiederholte Links zu achten und nur die Verfasser verdächtiger Beiträge um ein CAPTCHA bitten. Stammgäste könnten so direkt weiterdiskutieren.

Das [Protokoll](./layman-protocol-explanation.md) legt fest, wie App und Community eine Challenge und die Antwort darauf austauschen. Die App bestimmt, wie sie die Challenge darstellt. Der Betreiber kann den Code laufend verbessern, der entscheidet, **wann eine Rückfrage nötig ist**. Dafür muss er weder auf eine Protokollaktualisierung warten noch andere Communitys zur Übernahme derselben Regeln bewegen.
