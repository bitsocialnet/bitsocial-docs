---
title: Bitsocial Seeder
description: "Udržujte stránky komunit dostupné, i když je online jen málo čtenářů u počítače."
sidebar_position: 5
---

# Bitsocial Seeder

Desktopové aplikace už sdílejí načtené komunity. Vyhrazený seeder na veřejném serveru může poskytovat kopie nepřetržitě.

## Za domácím směrovačem

Prohlížeč se někdy nemůže přímo připojit k uzlu vlastníka. Oba se mohou spojit s veřejným seederem, který poskytuje stránky a předává ověřovací výzvy pro publikování.

![Uzel komunity a prohlížeč se připojují k veřejnému seederu.](/img/diagrams/bitsocial-seeder.svg)

Uzel vlastníka stále rozhoduje o přijetí příspěvků. Při výpadku lze načíst sdílené kopie, ale nové příspěvky musí počkat.

## Spustit seeder

Seeder využije místního démona Bitsocial nebo spustí přibaleného. Pro vyhrazený server doporučujeme Docker Compose.

[Návod k nastavení](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Zdrojový kód](https://github.com/bitsocialnet/bitsocial-seeder)
