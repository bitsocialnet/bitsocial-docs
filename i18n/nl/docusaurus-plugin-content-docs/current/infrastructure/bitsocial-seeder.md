---
title: Bitsocial Seeder
description: "Houd groepspagina's bereikbaar als er weinig desktopgebruikers online zijn."
sidebar_position: 5
---

# Bitsocial Seeder

Desktopapps delen de groepen die ze laden al met anderen. Een aparte seeder op een openbare server kan dag en nacht kopieën aanbieden.

## Achter een thuisrouter

Een browser kan soms niet rechtstreeks verbinding maken met de node van de eigenaar. Beide kunnen verbinding maken met een openbare seeder die pagina's levert en publicatiecontroles doorstuurt.

![De groepsnode en browser maken verbinding met een openbare seeder.](/img/diagrams/bitsocial-seeder.svg)

De node van de eigenaar beslist nog steeds welke berichten worden toegelaten. Gaat die offline, dan kunnen lezers gedeelde kopieën ophalen, maar moeten nieuwe berichten wachten.

## Draai een seeder

De seeder gebruikt een bestaande lokale Bitsocial-daemon of start de meegeleverde daemon. Voor een aparte server wordt Docker Compose aanbevolen.

[Installatiegids](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Broncode](https://github.com/bitsocialnet/bitsocial-seeder)
