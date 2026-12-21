---
title: Bitsocial Seeder
description: "Hold fellesskapssidene tilgjengelige selv når få lesere er på nett fra en datamaskin."
sidebar_position: 5
---

# Bitsocial Seeder

Skrivebordsapper deler allerede fellesskapene de laster inn. En dedikert seeder på en offentlig server kan levere kopier døgnet rundt.

## Bak en hjemmeruter

En nettleser kan ha problemer med å koble seg direkte til eierens node. Begge kan koble seg til en offentlig seeder som leverer sider og videresender utfordringer ved publisering.

![Fellesskapets node og nettleseren kobler seg til en offentlig seeder.](/img/diagrams/bitsocial-seeder.svg)

Eierens node avgjør fortsatt hvilke innlegg som godtas. Kobles den fra, kan leserne hente delte kopier, men nye innlegg må vente.

## Kjør en seeder

Seederen gjenbruker en lokal Bitsocial-daemon eller starter den medfølgende. Docker Compose anbefales for en dedikert server.

[Oppsettsveiledning](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Kildekode](https://github.com/bitsocialnet/bitsocial-seeder)
