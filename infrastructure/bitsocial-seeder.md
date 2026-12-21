---
title: Bitsocial Seeder
description: "Keep community pages reachable when few desktop readers are online."
sidebar_position: 5
---

# Bitsocial Seeder

Desktop apps already share the communities they load. A dedicated seeder on a public server can keep serving copies around the clock.

## Behind a home router

A browser may be unable to connect directly to the owner's node. Both can connect to a public seeder, which serves pages and forwards publishing challenges.

![The community node and browser connect to a public seeder.](/img/diagrams/bitsocial-seeder.svg)

The owner’s node still decides which posts to accept. If it goes offline, readers can fetch seeded copies but new posts must wait.

## Run a seeder

The seeder reuses a local Bitsocial daemon or starts the bundled one. Docker Compose is the recommended setup for a dedicated server.

[Setup guide](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Source code](https://github.com/bitsocialnet/bitsocial-seeder)
