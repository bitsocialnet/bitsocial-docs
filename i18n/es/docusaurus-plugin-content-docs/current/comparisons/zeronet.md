---
title: "Bitsocial y ZeroNet"
description: "Comparación de ZeroNet y su foro ZeroTalk con Bitsocial en cuanto al alojamiento entre pares, los permisos de publicación, el control del spam y qué ocurre si el propietario se desconecta."
---

# Bitsocial y ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) permite a los visitantes de un sitio web descargar sus archivos unos de otros y servirlos al siguiente visitante. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) es un foro basado en esta red con hilos, respuestas y votos positivos, muy parecido a [Seedit](/apps/seedit/).

Tanto en ZeroTalk como en Bitsocial, los lectores pueden ayudar a mantener una conversación en línea. ¿Qué pasa si se desconecta el nodo del propietario? En ZeroTalk, los autores ya autorizados pueden seguir publicando a través de otros pares. En Bitsocial, los lectores pueden seguir sirviendo copias, pero las nuevas respuestas deben esperar a que vuelva a conectarse el nodo de la comunidad.

## Cómo funciona ZeroNet

- **Sitios.** La dirección de un sitio se deriva de una clave pública. El propietario firma un archivo `content.json` que enumera los archivos del sitio y sus hashes. Los pares comprueban la firma y los hashes antes de aceptar una actualización. ZeroNet usa los formatos de dirección y firma de Bitcoin sin registrar los sitios ni las actualizaciones en la cadena de bloques de Bitcoin. Consulta las [preguntas frecuentes de ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Búsqueda de pares.** El cliente local de ZeroNet pregunta a los rastreadores de BitTorrent qué pares sirven el sitio. Descarga los archivos de esos pares, los sirve a otros visitantes y obtiene los cambios a medida que se actualiza el sitio. El navegador abre la interfaz web del cliente local.
- **Varios autores.** El propietario puede autorizar a otras claves a firmar archivos en directorios concretos. Las [reglas del sitio para el contenido de los usuarios](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) pueden limitar los nombres y tamaños de los archivos, indicar qué emisores de certificados se aceptan y bloquear a autores concretos.
- **Publicaciones en el foro.** En [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), cada autor tiene un directorio con un archivo `data.json`. Cuando alguien responde, su cliente [escribe y publica la actualización](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Los pares pueden comprobar por sí mismos la firma y el certificado del autor según las reglas del foro.

## Diferencias

### Quién acepta una respuesta

![ZeroTalk — Autor → Archivo firmado → Pares verifican. Bitsocial — Autor → Respuesta firmada → Nodo verifica.](/img/diagrams/zeronet.svg)

El propietario de un foro ZeroTalk fija las reglas de antemano. Una vez que el autor obtiene un certificado de un emisor aceptado, ni el emisor ni el propietario tienen que firmar cada respuesta. Los pares que disponen de las reglas del sitio pueden aceptar directamente el nuevo archivo del autor. El propietario sigue controlando los cambios en el propio sitio, incluida la elección de los emisores de confianza.

En Bitsocial, el autor firma la respuesta y la envía al nodo de la comunidad. Ese nodo comprueba la publicación, ejecuta la prueba de la comunidad y decide si incluye la respuesta. Otros pares pueden difundir el resultado, pero distribuir el contenido de una comunidad no les da autoridad para aceptar publicaciones en su nombre. Consulta [Protocolo entre pares](/peer-to-peer-protocol/).

### Control del spam

La [configuración de ejemplo de ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) acepta certificados de `zeroid.bit` y `kxoid.bit` y asigna por defecto 20 000 bytes a cada autor. Las reglas pueden conceder más espacio a un autor o excluirlo por completo. Los recién llegados necesitan un emisor de confianza para el sitio, aunque haya muchos pares sirviendo el foro. Otros sitios de ZeroNet pueden elegir reglas distintas.

Los usuarios de Bitsocial pueden generar un par de claves en su dispositivo. Quien gestiona cada comunidad puede ejecutar su propio código antes de aceptar una publicación. Por ejemplo, una comunidad puede pedir un captcha a quien publica por primera vez y dejar que lo omita quien ya haya participado. Consulta [Pruebas antispam personalizadas](/custom-challenges/).

### Qué sigue disponible

Cada par de ZeroNet guarda una copia local del sitio, incluido el código que lo muestra. Un visitante puede volver a abrir sin conexión las páginas descargadas. Un visitante nuevo sigue necesitando un par accesible que tenga los archivos.

En Bitsocial, la comunidad y la aplicación son independientes. [5chan](/apps/5chan/) y Seedit pueden mostrar la misma comunidad con diseños distintos. Si el nodo de la comunidad se detiene, los pares pueden servir la última versión publicada mientras siga vigente su registro firmado. Una vez caducado, quien tenga el identificador de contenido de una publicación aún puede obtenerla si algún par la ha conservado. Consulta [Dónde se guardan las publicaciones y cuánto duran](/content-persistence/).

### Navegador

Con la configuración habitual de ZeroNet se ejecuta un cliente independiente en el equipo del visitante. Las aplicaciones de Bitsocial pueden ejecutar un nodo de la red entre pares en una pestaña del navegador. En sus equipos de escritorio, los usuarios también pueden ayudar a distribuir el contenido de las comunidades que leen. Consulta [Red entre pares en el navegador](/browser-p2p/).

## Estado del proyecto

El [último commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) en la rama predeterminada del repositorio original de ZeroNet fue el 25 de enero de 2021. Esta comparación abarca ese cliente y el ejemplo original de ZeroTalk. Las bifurcaciones como [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) tienen su propio historial de desarrollo.

## Comparación

| Pregunta                           | ZeroNet y ZeroTalk                                                                                     | Bitsocial                                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Categoría                          | Sitios web entre pares, incluidos foros                                                                | Red de comunidades entre pares                                                            |
| Identidad                          | Claves del sitio y, en ZeroTalk, claves certificadas de los autores                                    | Pares de claves Ed25519 para usuarios y comunidades                                       |
| Dónde se guardan las publicaciones | En archivos de los autores que copian los pares que sirven el sitio                                    | En el nodo de la comunidad y en los pares que distribuyen su contenido                    |
| Quién acepta las publicaciones     | Cada par comprueba las reglas firmadas del sitio                                                       | El nodo de la comunidad                                                                   |
| Control del spam                   | Emisores aceptados, límites de archivos y expulsiones en ZeroTalk                                      | Cada comunidad elige sus propias pruebas                                                  |
| Nodo del propietario desconectado  | Los autores certificados pueden seguir publicando a través de los pares                                | Los pares pueden servir copias, pero las nuevas publicaciones deben esperar               |
| Navegador                          | Interfaz web que sirve un cliente local                                                                | Nodo de la red entre pares en una pestaña del navegador                                   |
| Principal ventaja y limitación     | Se puede seguir publicando sin el propietario, pero los recién llegados dependen de un emisor aceptado | Controles flexibles en cada publicación, pero el nodo de la comunidad debe estar en línea |
