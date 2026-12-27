---
title: Sfidat e personalizuara kundër spamit
description: "Si mund t’i përmirësojnë vazhdimisht komunitetet e Bitsocial kontrollet kundër spamit duke kërkuar më pak nga njerëzit që postojnë."
---

# Sfidat e personalizuara kundër spamit

Prek **Posto** dhe përgjigjja jote shfaqet. Mund ta kesh kaluar tashmë kontrollin kundër spamit pa parë asnjë CAPTCHA.

**Sfida** është kontrolli që kryen komuniteti para se të pranojë një postim, përgjigje ose votë. **Çdo komunitet mund të kryejë çfarëdo kontrolli që mund të shkruajë në kod.** Nyja e tij mund të kontrollojë moshën e llogarisë, reputacionin, adresën IP ose listën e përdoruesve të lejuar. Mund të kërkojë kod ftese, verifikim me SMS, një pagesë të vogël ose dëshmi të zotërimit të një tokeni. Mund edhe t’i kombinojë kontrollet.

## Si të kursen një hap SpamBlocker

Ta zëmë se hyn në llogari për të postuar përgjigjen tënde të parë në një komunitet që përdor [SpamBlocker](./anti-spam/spamblocker.md). Pas pak minutash përgjigjesh sërish. SpamBlocker e kontrollon përgjigjen e re dhe mund ta marrë parasysh hyrjen e mëparshme. Nëse kjo mjafton, vazhdon bisedën pa të kërkuar asgjë tjetër.

![SpamBlocker i kontrollon të dyja përgjigjet. Për të parën hyn në llogari, ndërsa tjetra pranohet pa kërkesa shtesë.](/img/diagrams/spamblocker-replies.svg)

Komuniteti vendos kur të kërkojë verifikim. Një postim me rrezik të ulët mund të pranohet automatikisht. Dikujt që poston të njëjtën lidhje disa herë brenda pak kohe mund t’i kërkohet të zgjidhë një CAPTCHA ose të hyjë në llogari. Komuniteti mund t’i refuzojë menjëherë postimet që duken si spam. Rregullat e lidhjes mund të kërkojnë hyrjen në llogari edhe kur rreziku është i ulët.

## Kush mund t’u përgjigjet postimeve të tua?

Sipas projektit [BSIP-14](https://bsips.bitsocial.net/bsip-14/), profili yt është një komunitet ku vetëm ti mund të hapësh një diskutim. Si parazgjedhje, të tjerët nuk mund të përgjigjen aty. Nëse i lejon përgjigjet, **ti zgjedh si do t’i kontrollojë profili yt**.

Aktualisht Seedit krijon profile ku mund të publikojë vetëm pronari. Përfytyro dy persona që përdorin një aplikacion që lejon përgjigje në profile. Maya përdor SpamBlocker që pjesëmarrësit e rregullt të mund të përgjigjen pa hyrë sërish në llogari. Leo pranon përgjigje vetëm nga personat në listën e tij të përdoruesve të lejuar. Secili mund t’i ndryshojë rregullat e veta pa ndikuar tek tjetri.

Këto rregulla vlejnë për diskutimin në profilin tënd. Nëse shpërndan aty një kopje të një postimi nga një forum, diskutimi fillestar vazhdon të ndjekë rregullat e forumit.

## Pse nyja e komunitetit duhet të jetë në linjë

Nyjet mund të shpërndajnë kopje të postimeve të pranuara. Vetëm nyja e komunitetit mund të pranojë një postim të ri. Kur ajo shkëputet nga rrjeti, **postimi pezullohet**. Një nyje që ka një kopje të diskutimit nuk ka të drejtë ta anashkalojë kontrollin apo ta zëvendësojë me kontrollin e vet.

Kjo zgjedhje i lejon administratorit të përdorë të dhëna private, si historiku i përpjekjeve të fundit, pa i ndarë me çdo nyje. Secili komunitet vendos se cilave shërbime t’u besojë dhe çfarë t’u kërkojë autorëve.

![I njëjti autor — Komuniteti A → Zgjidh captcha, Komuniteti B → Fut kuponin](/img/diagrams/custom-challenges.svg)

## Në hap me Web2

Kur dërguesit e spamit ndryshojnë taktikë, një faqe Web2 mund të ndryshojë mënyrën si i zbulon. Një komunitet Bitsocial ka të njëjtën liri. Mund të fillojë të kontrollojë nëse përsëriten lidhjet dhe t’u kërkojë vetëm autorëve të postimeve të dyshimta të zgjidhin një CAPTCHA. Pjesëmarrësit e rregullt mund t’i kthehen menjëherë bisedës.

[Protokolli](./layman-protocol-explanation.md) përcakton si e shkëmbejnë aplikacioni dhe komuniteti sfidën dhe përgjigjen. Aplikacioni vendos si ta shfaqë sfidën. Administratori mund të vazhdojë të përmirësojë kodin që vendos **kur të kërkohet verifikimi**, pa pritur përditësimin e protokollit ose pa u kërkuar komuniteteve të tjera të zbatojnë të njëjtat rregulla.
