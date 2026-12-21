---
title: Bitsocial Seeder
description: "Menține paginile comunităților accesibile când puțini cititori sunt conectați de pe calculator."
sidebar_position: 5
---

# Bitsocial Seeder

Aplicațiile desktop distribuie deja comunitățile încărcate. Un seeder dedicat pe un server public poate furniza copii permanent.

## În spatele unui router de acasă

Uneori browserul nu se poate conecta direct la nodul proprietarului. Ambele se pot conecta la un seeder public care furnizează paginile și transmite verificările pentru publicare.

![Nodul comunității și browserul se conectează la un seeder public.](/img/diagrams/bitsocial-seeder.svg)

Nodul proprietarului decide în continuare ce postări acceptă. Când e offline, cititorii pot obține copiile distribuite, dar postările noi trebuie să aștepte.

## Rulează un seeder

Seederul folosește un daemon Bitsocial local sau îl pornește pe cel inclus. Pentru un server dedicat se recomandă Docker Compose.

[Ghid de configurare](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Cod sursă](https://github.com/bitsocialnet/bitsocial-seeder)
