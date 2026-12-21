---
title: Bitsocial Seeder
description: "Mantén accesibles las páginas de las comunidades cuando haya pocos lectores conectados desde el escritorio."
sidebar_position: 5
---

# Bitsocial Seeder

Las aplicaciones de escritorio ya comparten las comunidades que cargan. Un seeder dedicado en un servidor público puede servir copias las 24 horas.

## Detrás de un enrutador doméstico

A veces el navegador no puede conectarse directamente al nodo del propietario. Ambos pueden conectarse a un seeder público que sirve páginas y reenvía los desafíos de publicación.

![El nodo de la comunidad y el navegador se conectan a un seeder público.](/img/diagrams/bitsocial-seeder.svg)

El nodo del propietario sigue decidiendo qué publicaciones acepta. Si se desconecta, los lectores pueden obtener copias compartidas, pero las nuevas publicaciones deben esperar.

## Ejecuta un seeder

El seeder reutiliza un demonio local de Bitsocial o inicia el que incluye. Para un servidor dedicado se recomienda Docker Compose.

[Guía de configuración](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [Código fuente](https://github.com/bitsocialnet/bitsocial-seeder)
