---
title: Bitsocial Seeder
description: "Mantenha as páginas das comunidades acessíveis quando poucos leitores estiverem online pelo desktop."
sidebar_position: 5
---

# Bitsocial Seeder

Os apps de desktop já compartilham as comunidades que carregam. Um seeder dedicado em um servidor público pode fornecer cópias o tempo todo.

## Atrás de um roteador doméstico

O navegador pode não conseguir se conectar diretamente ao nó do proprietário. Ambos podem se conectar a um seeder público que fornece páginas e encaminha desafios de publicação.

![O nó da comunidade e o navegador se conectam a um seeder público.](/img/diagrams/bitsocial-seeder.svg)

O nó do proprietário continua decidindo quais posts aceitar. Se ficar offline, os leitores podem obter as cópias compartilhadas, mas os novos posts precisam esperar.

## Execute um seeder

O seeder reutiliza um daemon local do Bitsocial ou inicia o daemon incluído. Para um servidor dedicado, recomenda-se o Docker Compose.

[Guia de configuração](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Código-fonte](https://github.com/bitsocialnet/bitsocial-seeder)
