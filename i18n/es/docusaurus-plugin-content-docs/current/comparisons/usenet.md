---
title: "Bitsocial y Usenet"
description: "Comparación de los grupos de noticias de Usenet con las comunidades de Bitsocial en cuanto a la creación de grupos, la moderación de respuestas y la disponibilidad de las conversaciones cuando falla un servidor."
---

# Bitsocial y Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) es una red pública de debate organizada en grupos temáticos llamados grupos de noticias. Dos personas pueden leer el mismo hilo y responderse a través de servidores de noticias distintos. En una aplicación de Bitsocial como [Seedit](/apps/seedit/), los lectores también pueden obtener copias de un hilo de distintos pares.

La diferencia se aprecia cuando alguien responde. En un grupo de noticias sin moderación, varios servidores pueden aceptar nuevas publicaciones de forma independiente. En Bitsocial, todas las respuestas se envían al nodo de la propia comunidad para su aprobación.

## Cómo funciona Usenet

- **Grupos de noticias.** El lector se conecta a un servidor de noticias y ve los grupos que ofrece. Los lectores de noticias y los servidores usan el protocolo [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) para intercambiar publicaciones, llamadas artículos.
- **Hilos.** Cada artículo tiene un `Message-ID` único. La [cabecera `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) de una respuesta enumera los identificadores de los artículos anteriores para que los lectores de noticias puedan reconstruir la conversación.
- **Distribución.** Los servidores [reenvían los artículos](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) a otros servidores interesados en esos grupos. Un servidor puede recibir el mismo artículo por varias vías y usar su identificador para descartar duplicados.
- **Moderación.** En un grupo moderado, los artículos se envían a un [moderador](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) para que los apruebe antes de su distribución. Los servidores también pueden filtrar artículos de forma local, incluso en grupos sin moderación.

## Diferencias

### Crear un grupo

Supongamos que quieres crear un grupo sobre la reparación de radios antiguas. Puedes añadirlo a tu propio servidor de noticias. Un [mensaje de control `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) pide a los demás servidores que también lo creen. Cada operador [decide si atiende la solicitud](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Los lectores cuyo servidor no ofrece el grupo necesitan otra vía de acceso.

En Bitsocial, creas un [par de claves para la comunidad](/identity-and-ownership/), pones en marcha su nodo y compartes su dirección. Los lectores pueden acceder directamente, aunque ninguna aplicación incluya la comunidad en un [directorio](/directories/).

### Quién puede frenar el spam

![Grupo sin moderar — A muestra el anuncio, B lo oculta. Bitsocial — Nodo rechaza el anuncio, A sin anuncio, B sin anuncio.](/img/diagrams/usenet.svg)

Si un servidor de Usenet filtra un anuncio de una tienda de radios, los lectores de otro servidor aún podrían verlo. En un grupo moderado, el moderador puede rechazar el anuncio antes de que circule.

Una comunidad de Bitsocial puede aplicar una [prueba](/custom-challenges/) a cada respuesta, como un captcha para quien publica por primera vez. Si el nodo rechaza la respuesta, esta nunca llega a formar parte del hilo de la comunidad. Los [moderadores](/local-moderation/) también pueden eliminar publicaciones más adelante.

### Cuando un servidor se desconecta

Si tu proveedor de Usenet cierra, puedes seguir publicando a través de otro servidor que ofrezca el grupo y permita publicar. Puede que falten artículos en los hilos antiguos. Los servidores pueden establecer distintos [periodos de conservación](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) para el mismo grupo.

Si el nodo de una comunidad de Bitsocial se desconecta, toda la comunidad pasa a ser de solo lectura. Los pares pueden [seguir sirviendo la última versión](/content-persistence/) mientras siga vigente su registro firmado. El propietario puede volver a poner en marcha el nodo en otro equipo con la misma clave y los mismos datos.

## Comparación

| Pregunta                           | Usenet                                                                                  | Bitsocial                                                                             |
| ---------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Categoría                          | Grupos de noticias públicos en servidores de noticias interconectados                   | Red de comunidades entre pares                                                        |
| Identidad del grupo                | Un nombre compartido entre servidores                                                   | Un par de claves de la comunidad                                                      |
| Cómo se encuentran los grupos      | Grupos que ofrece el servidor del lector                                                | Direcciones directas y directorios de las aplicaciones                                |
| Dónde se guardan las publicaciones | Copias en los servidores participantes                                                  | En el nodo de la comunidad y en los pares que distribuyen su contenido                |
| Quién acepta las respuestas        | Los servidores que permiten publicar, con aprobación previa en los grupos moderados     | El nodo de la comunidad                                                               |
| Control del spam                   | Filtros de los servidores y moderación opcional del grupo                               | Cada comunidad elige sus propias pruebas                                              |
| Interrupciones del servicio        | Los lectores pueden cambiar a otro servidor que ofrezca el grupo                        | Las nuevas publicaciones deben esperar a que vuelva el nodo de la comunidad           |
| Principal ventaja y limitación     | Hay varias vías para publicar, pero los servidores pueden mostrar historiales distintos | Un solo conjunto de reglas de publicación, pero un nodo concreto debe estar accesible |
