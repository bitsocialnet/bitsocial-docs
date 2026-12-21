---
title: Requisitos de hardware
description: "Qué necesita un nodo completo de Bitsocial, desde un perfil o unos tableros en una Raspberry Pi hasta una comunidad con un millón de comentarios."
---

# Requisitos de hardware

Un nodo completo de Bitsocial tiene dos procesos, un demonio [Kubo](https://github.com/ipfs/kubo) (IPFS) y un proceso Node.js que ejecuta el protocolo. Tanto [`bitsocial-cli`](/developer-tools/cli/) como las aplicaciones de escritorio de [5chan](/apps/5chan/) y [Seedit](/apps/seedit/) ejecutan ambos para alojar un perfil, varios tableros o una gran comunidad.

Consume mucho menos que un nodo IPFS típico. El contenido es solo texto, cada nodo guarda únicamente sus comunidades y los nodos se encuentran mediante rastreadores HTTP en vez de la DHT de IPFS.

## Referencia rápida

| Contenido del nodo                                                      | RAM   | CPU                  | Almacenamiento                                 | Ejemplos                                       |
| ----------------------------------------------------------------------- | ----- | -------------------- | ---------------------------------------------- | ---------------------------------------------- |
| Un [perfil](#profiles-and-desktop-apps) o algunas comunidades pequeñas  | 2 GB  | 2 núcleos de 64 bits | 16 GB, preferiblemente SSD                     | Raspberry Pi 4 o 5 (mínimo 2 GB), VPS mínimo   |
| Decenas de tableros o una comunidad con decenas de miles de comentarios | 4 GB  | 4 núcleos            | SSD de 64 GB                                   | Raspberry Pi 5 (4 u 8 GB) con SSD, VPS pequeño |
| Una comunidad con cientos de miles de comentarios y hasta un millón     | 16 GB | 4 núcleos o más      | SSD NVMe, unos 20 GB por millón de comentarios | Sobremesa, mini PC o VPS mediano               |

Las [aplicaciones de escritorio](#profiles-and-desktop-apps) ejecutan el mismo nodo, así que la tabla también vale para las comunidades que alojan. Son recomendaciones orientativas basadas en las mediciones siguientes, con margen para el sistema operativo y la primera publicación tras reiniciar, el momento de mayor carga.

## Por qué es más ligero que un nodo IPFS típico

El README de Kubo recomienda al menos 6 GB de RAM y 2 núcleos. Buena parte se destina a la DHT Amino para mantener la tabla de rutas y volver a anunciar cada bloque almacenado. Kubo estima unos 1 GiB de RAM por cada 20 millones de elementos. Bitsocial prescinde de la DHT.

- **Rastreadores en lugar de DHT.** Bitsocial configura Kubo para enviar búsquedas y anuncios de contenido solo a rastreadores HTTP (`bitsocial-cli` incluye seis por defecto). Los registros de comunidades viajan por pubsub. No hay tabla de rutas ni barrido de renovación de anuncios en la DHT. Los rastreadores guardan los anuncios 24 horas, por lo que el nodo los renueva. Consulta el [protocolo entre pares](/peer-to-peer-protocol/).
- **Solo texto.** Cada publicación contiene hasta 40 KB de texto firmado. Las imágenes y vídeos son enlaces externos. El nodo no guarda ni sirve archivos multimedia.
- **Solo comunidades propias.** El nodo conserva las comunidades que aloja, no toda la red. Cada comunidad fija su [política de conservación](/content-persistence/) de publicaciones antiguas.
- **Limpieza de páginas.** Cada actualización reescribe las páginas de una comunidad y `bitsocial-cli` ejecuta cada hora el recolector de basura de Kubo para borrar las antiguas.

## Mediciones

Las recomendaciones proceden del nodo principal del equipo de Bitsocial y de la prueba de un tablero grande en [pkc-js](https://github.com/pkcprotocol/pkc-js), la biblioteca de protocolo de cada nodo. Las cifras de memoria y disco sirven para estimar las necesidades de una Raspberry Pi, aún sin pruebas directas.

| Nodo                                                              | Memoria de Node.js                         | Memoria de Kubo | Disco                                                                 |
| ----------------------------------------------------------------- | ------------------------------------------ | --------------- | --------------------------------------------------------------------- |
| Nodo principal, 75 comunidades, tres días tras reiniciar          | Unos 630 MB más unos 115 MB de intercambio | Unos 205 MB     | Sin medir                                                             |
| Prueba, 2.000 hilos y 62.298 comentarios, primera publicación     | Pico de 1,66 GB                            | Pico de 210 MB  | Sin medir                                                             |
| Prueba, 33.000 hilos y 1.020.719 comentarios, primera publicación | Pico de 6,4 GB                             | Pico de 914 MB  | SQLite 1,9 GB, repositorio de Kubo hasta 15,5 GB antes de la limpieza |

![Memoria máxima al publicar por primera vez — 62 298 comentarios (Node.js 1.66 GB, Kubo 210 MB), 1 020 719 comentarios (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

En octubre de 2026, con Kubo 0.43.1 y Node.js 22, los dos primeros ciclos de publicación tardaron 19,7 y 3,7 segundos con 62.298 comentarios. Con un millón tardaron 18,9 minutos y unos 5 minutos. Al arrancar, el nodo vuelve a añadir cada comentario a Kubo y reconstruye todas las páginas. Tras ese pico inicial baja el consumo de memoria.

## CPU

Bastan dos núcleos de 64 bits para nodos pequeños porque Kubo y Node.js trabajan en paralelo. Una CPU más rápida reduce sobre todo el tiempo hasta que los lectores ven las publicaciones nuevas. Con un millón de comentarios cada ciclo tardó minutos. Para ese tamaño conviene usar un sobremesa, mini PC o VPS en lugar de una Raspberry Pi.

## Almacenamiento

El espacio aumenta con los comentarios conservados.

- **SQLite.** Una base de datos por comunidad, unos 2 KB por comentario.
- **Kubo.** El repositorio guarda comentarios, páginas actuales y páginas anteriores hasta la próxima limpieza horaria.

Calcula unos 20 GB por millón de comentarios, incluidos los picos. Un tablero que elimina hilos antiguos, por defecto a las 48 horas en 5chan, ocupa poco incluso con mucha actividad.

Usa un SSD. Las continuas escrituras aleatorias pequeñas de SQLite y Kubo son lentas en las microSD y las desgastan. En Raspberry Pi conecta un SSD USB 3 o arranca desde él. En Pi 5 también puedes usar un HAT NVMe.

## Red y disponibilidad

- **Ancho de banda.** Basta cualquier conexión permanente de banda ancha. El tráfico es texto, con publicaciones firmadas, votos y páginas de publicaciones. Importa más la subida porque los lectores descargan páginas del nodo. Al crecer la comunidad, lectores y [sembradores](/content-persistence/#who-keeps-posts-online) comparten la carga.
- **Disponibilidad.** Solo un nodo en línea responde a los desafíos y acepta nuevas publicaciones. Usa un equipo siempre encendido.
- **Accesibilidad.** Comprueba con `bitsocial reachability status` (`bitsocial-cli` 0.19.123 o posterior) si los nodos de escritorio y navegadores pueden conectarse. `bitsocial reachability setup` redirige puertos por UPnP detrás de un router y obtiene un certificado de confianza para los navegadores. Los sembradores también permiten cargar desde el navegador comunidades tras routers domésticos.

## Sistema operativo

- Linux, macOS o Windows de 64 bits. En Raspberry Pi usa Raspberry Pi OS de 64 bits.
- Para instalar `bitsocial-cli` con npm usa [una versión compatible de Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (desde 22.23.5 en 22.x, desde 24.22.3 en 24.x o desde 26.15.1). La imagen Docker admite `linux/amd64` y `linux/arm64`. Consulta [Bitsocial CLI](/developer-tools/cli/).

## Perfiles y aplicaciones de escritorio {#profiles-and-desktop-apps}

- **Perfiles.** Según el borrador [BSIP-14](https://bsips.bitsocial.net/bsip-14/), un perfil es una comunidad normal en la que solo publica su autor. Es lo más pequeño que puede alojar un nodo y corresponde a la primera fila. Pasar de un RPC alojado a un nodo de perfil propio en Raspberry Pi es la [vía de salida](/flagship-bitsocial-app/#non-custodial-rpc) prevista por Bitsocial.
- **Aplicaciones de escritorio.** Las de 5chan y Seedit incluyen Kubo y ejecutan el mismo nodo con las mismas rutas por rastreadores. Comparten las comunidades que abres mientras están activas y requieren algo más de memoria que `bitsocial-cli` para la ventana. La comunidad alojada solo está en línea con la aplicación abierta. Si otros dependen de ella, usa `bitsocial-cli` en un equipo siempre encendido.
