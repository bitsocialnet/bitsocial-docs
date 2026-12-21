---
title: Bitsocial Seeder
description: "Hold fællesskabernes sider tilgængelige, selv når få læsere er online fra en computer."
sidebar_position: 5
---

# Bitsocial Seeder

Desktopapps deler allerede de fællesskaber, de indlæser. En dedikeret seeder på en offentlig server kan levere kopier døgnet rundt.

## Bag en hjemmerouter

En browser kan have svært ved at forbinde direkte til ejerens node. Begge kan forbinde til en offentlig seeder, der leverer sider og videresender udfordringer ved publicering.

![Fællesskabets node og browseren forbinder til en offentlig seeder.](/img/diagrams/bitsocial-seeder.svg)

Ejerens node afgør stadig, hvilke opslag der godkendes. Går den offline, kan læsere hente delte kopier, men nye opslag må vente.

## Kør en seeder

Seederen genbruger en lokal Bitsocial-dæmon eller starter den medfølgende. Docker Compose anbefales til en dedikeret server.

[Opsætningsvejledning](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Kildekode](https://github.com/bitsocialnet/bitsocial-seeder)
