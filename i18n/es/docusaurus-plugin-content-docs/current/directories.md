---
title: Directorios
description: Cómo las aplicaciones de Bitsocial permiten que las comunidades compitan por un nombre temático en lugar de reservarlo para quien lo reclamó primero.
---

# Directorios

En Reddit, un nombre como `r/opensource` solo puede pertenecer a una comunidad, y quien la controla se lo queda. Si sus moderadores toman decisiones que no gustan a los usuarios, la única alternativa es crear `r/opensource2`. La nueva comunidad empieza con cero suscriptores, aunque a la mayoría de quienes se suscribieron a `r/opensource` les importaba el código abierto, no ese equipo de moderación en particular.

Las aplicaciones de Bitsocial evitan esto con los **directorios**. Un directorio es un nombre temático, como `opensource`, por el que compiten las comunidades. La ruta corta de ese nombre abre la comunidad que ocupe el primer puesto en cada momento, de modo que una comunidad mejor puede quedarse con el nombre sin pedir permiso a nadie.

## Cómo funciona

1. **Un código de directorio es un nombre temático.** Seedit usa rutas como `/s/funny`. 5chan usa rutas propias de los imageboards, como `/g/`.
2. **Las comunidades compiten como candidatas.** Cada directorio tiene una lista de comunidades candidatas, cada una con su propia dirección exacta, como `funny-posting.bso`.
3. **La candidata mejor clasificada se queda con la ruta.** Al abrir `/s/funny` se muestra la ganadora actual.
4. **Perder no borra nada.** Una comunidad que no es la ganadora conserva su dirección, sus publicaciones y sus suscriptores, y cualquiera puede seguir abriéndola directamente.

## El nombre es la puerta de entrada, no una identidad

Un código de directorio es solo una ruta de descubrimiento. Todo lo que perdura apunta a una comunidad exacta:

![/s/funny — Antes A, Después B. Suscripción actual — A.](/img/diagrams/directory-switch.svg)

- Suscribirse desde `/s/funny` suscribe a la dirección exacta de la ganadora actual. El código de directorio en sí nunca se guarda como suscripción.
- Los enlaces a publicaciones siempre usan la dirección exacta de la comunidad, así que un enlace antiguo no puede empezar a apuntar a otra comunidad cuando cambia la ganadora.
- Cuando cambia la ganadora, Seedit no toca las suscripciones existentes y pregunta a cada suscriptor si quiere pasarse a la nueva ganadora, conservar ambas o quedarse con la comunidad actual. El cambio automático es una opción que se activa por directorio, y cada cambio automático muestra un aviso con la opción de deshacerlo. Estas propuestas siguen el orden publicado que se describe más abajo, no los votos.

Por tanto, una comunidad rival no se lleva las suscripciones de nadie. Gana el nombre: los nuevos visitantes llegan a ella. Quienes preferían la comunidad anterior la conservan.

## Por qué no nombres por orden de llegada

- **Sin acaparamiento.** Tener un buen nombre no basta. Una comunidad tiene que seguir siendo la mejor candidata para él.
- **Ningún administrador asigna nombres.** Que un administrador repartiera los nombres recrearía el veto central que Bitsocial se diseñó para eliminar.
- **Los competidores conservan un camino hacia el público.** Una comunidad rival apunta al mismo nombre en lugar de empezar de cero con uno peor.
- **Los clientes coinciden en la ganadora.** Seedit aplica las mismas reglas en todas partes, así que los clientes que han contado los mismos votos muestran la misma ganadora. Pueden diferir brevemente mientras se propagan los votos nuevos. Seedit no pone a otra candidata en su lugar porque la ganadora sea temporalmente inaccesible desde la conexión de un usuario. Una aplicación que no cuenta los votos usa el orden publicado.

## Cómo se eligen hoy las ganadoras

Las candidatas se publican como archivos JSON en el repositorio [bitsocialnet/lists](https://github.com/bitsocialnet/lists), un archivo por directorio, y una comunidad se une a un directorio mediante un pull request a su archivo. Después, los votos deciden la ganadora. Hasta que alguien vota en un directorio, decide el orden publicado en su archivo.

- **5chan** celebra una votación por directorio con [`@bitsocial/pubsub-voting`](https://github.com/bitsocialnet/pubsub-voting). Los clientes intercambian papeletas firmadas a través de libp2p gossipsub y calculan el recuento por sí mismos, sin ningún servidor que cuente los votos. Para votar hace falta tener un 5chan Pass, un token intransferible, y cada titular tiene un voto. Votar por un tablón que todavía no está en la lista lo nomina. Las votaciones se realizan en la red principal de Ethereum. El tablón con más votos gana el directorio, siempre que esté en línea y cumpla los requisitos del directorio.
- **Seedit** ordena las candidatas de un directorio por puntuación, después por el momento en que se añadieron y después por dirección. Cada archivo de directorio lleva un número de revisión, y cualquier cambio en sus candidatas o en su ganadora publica una nueva revisión. Este orden publicado solo decide la ruta corta hasta que alguien vota en el directorio. A partir de entonces gana la comunidad más votada. Las suscripciones predeterminadas y las propuestas de cambio de comunidad siguen siempre el orden publicado. La votación funciona como en 5chan, pero requiere Seedit Gold, otro token intransferible.

Para contar votos, una aplicación tiene que ejecutar su propio nodo peer-to-peer. Si en cambio se conecta a un nodo separado, como hacen por defecto las aplicaciones de escritorio, usa el orden publicado.

## ¿Protocolo o aplicación?

Los directorios no forman parte de PKC, la capa peer-to-peer que almacena y transporta las comunidades. Son una convención que los clientes aplican por encima de ella, junto con las listas predeterminadas y la búsqueda; consulta [Descubrimiento de contenido](./content-discovery.md). Un cliente puede leer los mismos archivos de directorio, publicar los suyos propios u omitir los directorios por completo, y los usuarios siempre pueden abrir cualquier comunidad por su dirección.
