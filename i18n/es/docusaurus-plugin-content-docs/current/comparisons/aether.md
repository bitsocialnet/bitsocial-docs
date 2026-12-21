---
title: "Bitsocial y Aether"
description: "Comparación de los foros de discusión entre pares de Aether con Bitsocial en cuanto a la elección de moderadores, los filtros locales, la prueba de trabajo y la duración de las publicaciones en línea."
---

# Bitsocial y Aether

[Aether](https://getaether.net/) es una aplicación de discusión entre pares con foros temáticos, conversaciones en hilos y votos. Al igual que [Seedit](/apps/seedit/), permite crear una comunidad sin pedir espacio para alojarla a quien gestiona una plataforma.

Las decisiones de moderación tienen efectos distintos en cada sistema. En Aether, dos personas pueden tener la misma copia de un hilo y discrepar sobre qué respuestas ocultar. En Bitsocial, el nodo de la comunidad decide de entrada qué respuestas forman parte del hilo.

## Cómo funciona Aether

- **Replicación.** Los pares de Aether intentan conservar una copia de los textos recientes de la red, incluidas publicaciones de foros que el lector nunca ha abierto. Al conectarse, intercambian cambios. Cada cliente crea su propia vista de los foros e hilos a partir de esos datos compartidos. Consulta el [resumen técnico de Aether](https://getaether.net/docs/tech/).
- **Identidad y spam.** Los usuarios firman sus aportaciones con un par de claves. Cada cambio, incluso un voto, lleva además una prueba de trabajo basada en Hashcash. El remitente dedica tiempo de cómputo a generarla y los pares la verifican antes de aceptar el cambio.
- **Conservación.** El cliente [establece por defecto 180 días](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) tanto para el historial de la red como para el local. Cuando un par alcanza su límite de tiempo o espacio, empieza a descartar los contenidos cuya última actividad es más antigua.
- **Moderación.** Quien crea un foro puede nombrar moderadores. Sus acciones aparecen en un registro público y cada lector puede desactivar a un moderador localmente. En el [modelo de moderación de Aether](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337), las preferencias del lector prevalecen sobre la configuración predeterminada del foro.

## Diferencias

### Qué ocurre cuando un moderador elimina una respuesta

![Aether — El lector elige (A ve la respuesta, B la oculta). Bitsocial — Retirada aceptada (A ve la retirada, B ve la retirada).](/img/diagrams/aether.svg)

Supongamos que un moderador elimina una respuesta por salirse del tema. Aether distribuye la acción de moderación junto con la conversación. Para quien confía en ese moderador, la respuesta queda oculta. Quien lo haya desactivado aún puede verla en su copia. Ambos pueden permanecer en el mismo foro.

En Bitsocial, el nodo de la comunidad comprueba la solicitud firmada del moderador según los roles que ha asignado el propietario. Si acepta la eliminación, la comunidad publica el cambio para todos. Quien haya guardado la respuesta original puede conservar una copia. Cada aplicación también puede filtrar lo que muestra. Consulta [Moderación local](/local-moderation/).

### Quién elige a los moderadores

Las [reglas electorales de Aether](https://getaether.net/docs/faq/voting_and_elections/) describen una votación continua. Los participantes pueden votar para nombrar o destituir a un moderador. Los votos son públicos y duran seis meses. El resultado determina la opción predeterminada para los lectores que no hayan hecho su propia elección. La [pestaña Elecciones en el código fuente publicado del cliente](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) aún muestra un marcador de posición. Las preguntas frecuentes describen el proceso previsto, pero esa versión de la pestaña no permite votar.

En Bitsocial, el propietario elige a los moderadores de su comunidad. Dos comunidades con equipos de moderación distintos pueden competir por el mismo tema en el [directorio](/directories/) de una aplicación. Si otra comunidad obtiene la ruta `/s/funny` en Seedit, los nuevos visitantes llegan a ella. La comunidad anterior conserva sus moderadores, publicaciones y dirección.

### Dónde se frena el spam

Aether encarece la publicación masiva al exigir trabajo de cómputo por cada cambio. Una vez que una publicación supera los controles de la red, los pares pueden copiarla aunque sus lectores la oculten. En Bitsocial, cada comunidad puede ejecutar una [prueba](/custom-challenges/) distinta antes de que una publicación aparezca en su feed. Una puede pedir un captcha y otra consultar una lista de autores autorizados. Las publicaciones rechazadas quedan fuera de los datos publicados por la comunidad.

### Qué debe almacenar cada lector

La amplia replicación de Aether permite al lector abrir otro foro con datos que ya tiene en el disco. También implica que una instalación nueva debe ponerse al día con la actividad de muchos más foros de los que sigue el lector.

Un cliente de Bitsocial obtiene las comunidades y los hilos que abre el lector. El nodo de la comunidad y los pares que distribuyen el contenido se encargan de servirlo. Cada comunidad elige su política de conservación, por lo que un tablón de imágenes efímeras y un foro con años de historial pueden usar el mismo protocolo. Para publicar algo nuevo, el nodo de la comunidad debe estar accesible. Consulta [Dónde se guardan las publicaciones y cuánto duran](/content-persistence/).

## Estado del proyecto

La última entrada del [registro de cambios del cliente de escritorio](https://getaether.net/docs/changelog/) de Aether es `2.0.0.dev.15`, de noviembre de 2020. El [último commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) en la rama predeterminada del cliente original fue en julio de 2021. Se desconoce cuántos pares siguen intercambiando publicaciones.

## Comparación

| Pregunta                       | Aether                                                                                                      | Bitsocial                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Categoría                      | Aplicación de discusión entre pares                                                                         | Red de comunidades entre pares                                                                     |
| Identidad                      | Pares de claves de los usuarios                                                                             | Pares de claves Ed25519 para usuarios y comunidades                                                |
| Qué conserva un par            | Textos recientes de distintos foros                                                                         | Contenido de las comunidades que lee o ayuda a distribuir                                          |
| Publicación                    | Los pares intercambian directamente los cambios firmados                                                    | El nodo de la comunidad acepta o rechaza cada publicación                                          |
| Control del spam               | Prueba de trabajo por cada cambio                                                                           | Pruebas elegidas por cada comunidad                                                                |
| Moderación                     | Acciones públicas que los lectores pueden invalidar localmente                                              | Los propietarios asignan roles y el nodo de la comunidad aplica las decisiones                     |
| Conservación                   | 180 días por defecto, según los límites locales                                                             | Cada comunidad fija su política                                                                    |
| Navegador                      | Cliente de escritorio con un par integrado                                                                  | Nodo de la red entre pares en una pestaña del navegador                                            |
| Principal ventaja y limitación | Los lectores pueden elegir moderadores, pero los pares copian también conversaciones ajenas a sus intereses | Los lectores eligen qué descargar, pero las nuevas publicaciones dependen del nodo de la comunidad |
