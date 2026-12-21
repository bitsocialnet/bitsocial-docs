---
title: Bitsocial Seeder
description: "Mantén les pàgines de les comunitats accessibles quan hi hagi pocs lectors connectats des de l’escriptori."
sidebar_position: 5
---

# Bitsocial Seeder

Les aplicacions d’escriptori ja comparteixen les comunitats que carreguen. Un seeder dedicat en un servidor públic pot servir còpies dia i nit.

## Darrere d’un encaminador domèstic

El navegador pot tenir problemes per connectar-se directament al node del propietari. Tots dos es poden connectar a un seeder públic que serveix pàgines i reenvia els reptes de publicació.

![El node de la comunitat i el navegador es connecten a un seeder públic.](/img/diagrams/bitsocial-seeder.svg)

El node del propietari continua decidint quines publicacions accepta. Si es desconnecta, els lectors poden obtenir còpies compartides, però les noves publicacions han d’esperar.

## Executa un seeder

El seeder reutilitza un dimoni local de Bitsocial o inicia el que duu incorporat. En un servidor dedicat es recomana Docker Compose.

[Guia de configuració](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Codi font](https://github.com/bitsocialnet/bitsocial-seeder)
