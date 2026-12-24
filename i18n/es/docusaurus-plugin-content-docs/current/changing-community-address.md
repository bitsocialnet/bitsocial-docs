---
title: Cambiar la dirección de una comunidad
description: Qué pasa con las publicaciones existentes y con los lectores cuando una comunidad recibe un nombre, lo cambia o deja de usarlo.
---

# Cambiar la dirección de una comunidad

Cambiar la dirección de una comunidad no elimina sus publicaciones. Pero sustituir un nombre por otro distinto sí oculta las publicaciones hechas con el nombre anterior. Por eso la comunidad puede parecer vacía aunque todas las publicaciones sigan en su base de datos.

La dirección de una comunidad es su nombre, como `cooking.bso`, o su clave pública si no tiene nombre. La clave pública es siempre la misma, sea cual sea el nombre. Cambiar el nombre y cambiar la dirección son la misma acción.

## Qué pasa con las publicaciones existentes

| Cambio                                                       | Publicaciones anteriores al cambio                                                                 |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Añadir un primer nombre: de la clave pública a `cooking.bso` | Siguen visibles                                                                                    |
| Sustituir el nombre: de `cooking.bso` a `recipes.bso`        | Las publicaciones escritas para `cooking.bso` se ocultan                                           |
| Volver al nombre anterior: de `recipes.bso` a `cooking.bso`  | Las publicaciones escritas para `cooking.bso` vuelven y las escritas para `recipes.bso` se ocultan |
| Dejar de usar el nombre: de `cooking.bso` a la clave pública | Siguen visibles                                                                                    |

Las publicaciones ocultas tampoco cuentan en el número de respuestas ni en las estadísticas de la comunidad. Las publicaciones hechas antes de que la comunidad tuviera algún nombre siguen visibles en todos los casos.

## Por qué un nombre nuevo oculta las publicaciones antiguas

Cada publicación lleva la firma criptográfica de su autor, y esa firma incluye el nombre de la comunidad para la que se escribió. Las aplicaciones rechazan una publicación firmada para un nombre cuando aparece en una comunidad con otro nombre. Por eso el nodo de la comunidad deja fuera esas publicaciones.

El propietario no puede actualizar las publicaciones antiguas, porque solo sus autores pueden firmarlas. Si una comunidad no tiene nombre, no hay nombre que comparar, así que las aplicaciones comprueban su clave pública.

## Qué pasa con los lectores

- **Quienes abren la comunidad por su nombre anterior** no siguen el cambio. Su aplicación rechaza las actualizaciones que llevan el nombre nuevo, y no pueden publicar con el nombre anterior. Tienen que abrir la comunidad por su nombre nuevo o por su clave pública.
- **Quienes la abren por su clave pública** siguen el cambio automáticamente.

## Antes de cambiarla

1. **Elige el nombre pronto.** Añadir un primer nombre es seguro en cualquier momento. Sustituirlo oculta todas las publicaciones hechas con él.
2. **Primero, haz que el nombre nuevo apunte a tu comunidad.** Pon la clave pública de la comunidad en el registro `bitsocial` del nombre. Hasta que el registro sea correcto, nadie podrá abrir la comunidad por el nombre nuevo.
3. **Anuncia la dirección nueva** mientras la gente todavía pueda leer la comunidad en la anterior.
4. **Conserva la propiedad del nombre anterior.** Necesitas ese nombre si quieres volver a él, y así nadie más puede usarlo para otra comunidad.

El cambio se puede hacer en el nodo que aloja la comunidad o desde una cuenta con el rol `owner`. Consulta [Roles y permisos de la comunidad](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Si tus publicaciones han desaparecido

Si la comunidad parece vacía después de ponerle un nombre nuevo, hay dos formas de recuperar las publicaciones:

- **Volver al nombre anterior.** Las publicaciones hechas con él reaparecen, y las hechas con el nombre más reciente se ocultan.
- **Dejar de usar el nombre y usar la clave pública.** Las publicaciones hechas con todos los nombres de la comunidad se muestran juntas. A partir de entonces, la gente tiene que abrir la comunidad por su clave pública.

## Pasar de `.eth` a `.bso`

Este es el único cambio de dirección que puede hacer que se eliminen publicaciones. Antes, `cooking.eth` y `cooking.bso` se trataban como el mismo nombre, pero ahora son nombres separados que pueden tener propietarios distintos.

La primera vez que una comunidad se inicia con pkc-js 0.0.169 o posterior, una actualización única de la base de datos elimina para siempre las publicaciones escritas para cualquier nombre `.eth` que no sea el nombre actual de la comunidad, junto con todas sus respuestas.

El nodo elimina su propia copia de seguridad en cuanto la actualización termina bien. Si quieres conservar una copia de esas publicaciones, detén el nodo y copia tú la base de datos de la comunidad antes de actualizar.

La actualización también elimina las ediciones y las acciones de moderación hechas con esos nombres, incluidos los bloqueos de autores. Después, revisa tus bloqueos y vuelve a aplicarlos si hace falta.

Los cambios de nombre posteriores no repiten esta eliminación.

## Referencia técnica

Las reglas exactas, incluidos los códigos de error y cómo se comprueban los registros, están en la documentación de pkc-js sobre [nombres y direcciones](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
