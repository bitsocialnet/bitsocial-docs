---
title: Bitsocial Seeder
description: "Håll gruppsidorna tillgängliga när få läsare är online från datorn."
sidebar_position: 5
---

# Bitsocial Seeder

Skrivbordsappar delar redan de grupper de läser in. En särskild seeder på en offentlig server kan tillhandahålla kopior dygnet runt.

## Bakom en hemrouter

En webbläsare kan ha svårt att ansluta direkt till ägarens nod. Båda kan ansluta till en offentlig seeder som levererar sidor och vidarebefordrar utmaningar vid publicering.

![Gruppnoden och webbläsaren ansluter till en offentlig seeder.](/img/diagrams/bitsocial-seeder.svg)

Ägarens nod avgör fortfarande vilka inlägg som godkänns. Om den går offline kan läsarna hämta delade kopior, men nya inlägg får vänta.

## Kör en seeder

Seedern återanvänder en lokal Bitsocial-demon eller startar den medföljande. Docker Compose rekommenderas för en dedikerad server.

[Installationsguide](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Källkod](https://github.com/bitsocialnet/bitsocial-seeder)
