---
title: Egyéni levélszemét-ellenes kihívások
description: "Hogyan javíthatják a Bitsocial-közösségek a spamszűrést úgy, hogy közben egyre kevesebbet kérnek a szerzőktől?"
---

# Egyéni levélszemét-ellenes kihívások

Rákoppintasz a **Közzététel** gombra, és a válaszod megjelenik. Lehet, hogy már át is mentél a spamellenőrzésen anélkül, hogy CAPTCHA-t láttál volna.

A **kihívás** az az ellenőrzés, amelyet a közösség egy bejegyzés, válasz vagy szavazat elfogadása előtt végez. **Minden közösség bármilyen, kódban leírható ellenőrzést végezhet.** A csomópont vizsgálhatja a fiók korát, a szerző hírnevét, az IP-címet vagy az engedélyezettek listáját. Kérhet meghívókódot, SMS-es megerősítést, kisebb összeget vagy igazolást egy token birtoklásáról. Az ellenőrzéseket kombinálhatja is.

## Hogyan takaríthat meg egy lépést a SpamBlocker?

Tegyük fel, hogy bejelentkezel, hogy elküldd az első válaszodat egy olyan közösségben, ahol a [SpamBlocker](./anti-spam/spamblocker.md) működik. Néhány perc múlva ismét válaszolsz. A SpamBlocker az új választ is ellenőrzi, és figyelembe veheti a korábbi bejelentkezésedet. Ha ez elég, újabb kérdés nélkül folytathatod a beszélgetést.

![A SpamBlocker mindkét választ ellenőrzi. Az elsőhöz bejelentkezel, a következő további kérdés nélkül átmegy.](/img/diagrams/spamblocker-replies.svg)

A közösség dönti el, mikor kér megerősítést. Az alacsony kockázatú bejegyzés automatikusan átmehet. Aki gyors egymásutánban többször is beküldi ugyanazt a linket, annak esetleg meg kell oldania egy CAPTCHA-t vagy be kell jelentkeznie. A közösség azonnal elutasíthatja a valószínűleg spamnek minősülő bejegyzéseket. A kapcsolatra vonatkozó szabályok alacsony kockázati pontszám mellett is megkövetelhetik a bejelentkezést.

## Miért kell elérhetőnek lennie a közösség csomópontjának?

A csomópontok megoszthatják az elfogadott bejegyzések másolatait. Új bejegyzést csak a közösség saját csomópontja fogadhat el. Ha elérhetetlenné válik, **a közzététel szünetel**. A beszélgetés másolatát tároló csomópont nem jogosult kihagyni az ellenőrzést, vagy a sajátjával helyettesíteni.

Így az üzemeltető bizalmas adatokat, például a legutóbbi próbálkozások előzményeit is felhasználhatja anélkül, hogy minden csomóponttal megosztaná őket. A közösség dönti el, mely szolgáltatásokban bízik meg, és mit kér a szerzőktől.

![Azonos szerző — A közösség → CAPTCHA megoldása, B közösség → Kód megadása](/img/diagrams/custom-challenges.svg)

## Lépést tartani a Web2-vel

Ha a spammerek taktikát váltanak, egy Web2-es oldal változtathat a felismerésük módján. Egy Bitsocial-közösségnek ugyanez a szabadsága. Figyelheti például az ismétlődő linkeket, és csak a gyanús bejegyzések szerzőitől kérheti CAPTCHA megoldását. A törzstagok azonnal folytathatják a beszélgetést.

A [protokoll](./layman-protocol-explanation.md) szabja meg, hogyan küldi el egymásnak az alkalmazás és a közösség a kihívást és a választ. A megjelenítésről az alkalmazás dönt. Az üzemeltető folyamatosan fejlesztheti a kódot, amely eldönti, **mikor kérjen megerősítést**. Ehhez nem kell protokollfrissítésre várnia vagy más közösségeket is rávennie ugyanezeknek a szabályoknak az átvételére.
