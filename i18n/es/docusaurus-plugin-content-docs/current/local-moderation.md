---
title: Moderación local, no prohibiciones globales
description: Lo que Bitsocial quiere decir cuando dice que la moderación se mantiene local.
---

# Moderación local, no prohibiciones globales

Bitsocial no está libre de moderación. Es moderación sin un superadministrador a nivel de protocolo.

Los propietarios de comunidades todavía establecen reglas para sus propios espacios. Las aplicaciones aún deciden qué indexan, clasifican o resaltan. Lo que Bitsocial no incluye es una autoridad global que pueda confiscar una comunidad o borrar una identidad de la propia red.

Para obtener un recorrido más amplio en inglés sencillo sobre propiedad de la comunidad, publicación, desafíos y firmas de moderadores, lea [Una explicación completa y sencilla del protocolo Bitsocial.](./layman-protocol-explanation.md).

## Cómo funciona la moderación

- Un propietario de comunidad puede moderar esa comunidad.
- Una aplicación puede elegir qué indexa o muestra
- Un usuario puede pasar a otra comunidad u otra aplicación.

Si una aplicación te filtra, otra aplicación aún puede elegir mostrarte. Si una comunidad te rechaza, otra comunidad puede aceptarte o tú puedes crear la tuya propia.

![Una publicación — Aplicación A → Post filtrado, Aplicación B → Post visible](/img/diagrams/local-moderation.svg)

## Roles y permisos de la comunidad

Los valores `owner`, `admin` y `moderator` de `community.roles` otorgan permisos efectivos en una sola comunidad. En pkc-js 0.0.101 el nodo aplica estas comprobaciones a las publicaciones firmadas recibidas por pubsub.

| Acción                                                                                                   | Moderador | Administrador | Propietario |
| -------------------------------------------------------------------------------------------------------- | --------- | ------------- | ----------- |
| Moderar contenido, por ejemplo eliminar publicaciones, bloquear hilos y aprobar publicaciones pendientes | Sí        | Sí            | Sí          |
| Editar propiedades públicas como título, descripción, reglas y funciones                                 | No        | Sí            | Sí          |
| Cambiar `community.roles`                                                                                | No        | No            | Sí          |
| Editar el antiguo campo `address`                                                                        | No        | No            | Sí          |
| Editar los ajustes privados `community.settings`, incluida la configuración de desafíos                  | No        | No            | No          |

La moderación usa `createCommentModeration()` y las ediciones públicas de la comunidad usan `createCommunityEdit()`. Ambas son publicaciones firmadas y pasan por el intercambio de desafíos de la comunidad. Un rol no exime automáticamente de los desafíos, aunque el operador del nodo puede configurar excepciones por rol.

Se autentica al firmante de la publicación. Un rol puede asignarse a una dirección de autor derivada de una clave o a un dominio. Este debe coincidir con el nombre declarado por el autor y resolverse en la clave de firma. Declarar una dirección no basta para obtener sus permisos.

### Roles públicos y control del alojamiento

Los ajustes privados `community.settings` se editan con `community.edit()` en el nodo anfitrión, localmente o mediante acceso RPC privilegiado al nodo. Incluyen la configuración real de desafíos. El registro público `community.challenges` solo describe los desafíos configurados. Ni siquiera una cuenta `owner` puede publicar cambios de ajustes privados por pubsub.

El rol `owner` por sí solo no proporciona la clave privada de la comunidad ni acceso al nodo anfitrión. Iniciar, detener o eliminar la comunidad alojada también corresponde a la gestión del nodo. La autoridad de edición local del operador es independiente de la entrada de la cuenta seleccionada en `community.roles`. Para el control de claves consulta [Identidad y propiedad de la comunidad](./identity-and-ownership.md).

La restricción al propietario se aplica a campos concretos, no a toda edición potencialmente destructiva. En 0.0.101 la comprobación explícita abarca `roles` y el antiguo `address`, pero no el campo público más reciente `name`. No garantiza que toda propiedad relacionada con la identidad sea exclusiva del propietario.

### Implementación e historia

Las [comprobaciones de permisos de pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) y las [pruebas de edición de comunidades](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) definen estos límites. Las [pruebas de diciembre de 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) de Rinse12 ya distinguían los tres roles. Rinse12 confirmó en la [incidencia 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) que se había implementado la edición remota de comunidades.

## Lo que evita Bitsocial

Bitsocial evita el conocido punto de estrangulamiento de la plataforma donde una empresa controla:

- el gráfico social
- la base de datos de moderación
- la superficie del descubrimiento
- el espacio de nombres de la cuenta

Ese punto central es lo que convierte una decisión de política de producto en una prohibición en toda la red.

## La compensación práctica

La moderación local no significa que todas las aplicaciones se verán idénticas. Significa que las consecuencias de la moderación siguen teniendo alcance:

- Las reglas de la comunidad se aplican dentro de esa comunidad.
- Las reglas de la aplicación se aplican dentro de esa aplicación.
- Ninguno de los dos se convierte automáticamente en ley protocolar.

Eso es lo que la iniciativa “no a las prohibiciones globales” intenta preservar.
