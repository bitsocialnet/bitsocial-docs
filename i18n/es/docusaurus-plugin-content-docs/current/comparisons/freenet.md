---
title: "Bitsocial y Freenet"
description: "Comparación de Freenet y su aplicación de chat River con Bitsocial en cuanto al alojamiento, la moderación, la privacidad y quién puede aceptar mensajes si se desconecta el creador de una sala."
---

# Bitsocial y Freenet

[Freenet](https://freenet.org/) es una red entre pares para ejecutar aplicaciones. En su aplicación de chat en grupo, [River](https://github.com/freenet/river), cada sala tiene un propietario, miembros y reglas. Los pares de Freenet almacenan los datos de la sala y verifican los mensajes nuevos, así que los miembros pueden seguir hablando aunque el creador se desconecte. En Bitsocial también puede haber muchos pares sirviendo las publicaciones de una comunidad, pero solo el nodo de la propia comunidad puede aceptar una nueva. **Bitsocial lo ha diseñado así para que cada comunidad pueda aplicar cualquier control antispam que sea capaz de programar.**

![Los pares de River verifican los mensajes cuando el propietario está desconectado. El nodo de Bitsocial aplica los controles de la comunidad. Si se detiene, se pausa la publicación y los demás pares pueden seguir compartiendo copias.](/img/diagrams/freenet.svg)

Dos proyectos han usado el nombre Freenet. Esta página trata de la red que se llamaba Locutus y adoptó el nombre de Freenet en 2023. La red de publicación anónima anterior continúa como [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Cómo funciona Freenet

- **Contratos.** Cada aplicación define sus datos y las reglas para modificarlos en un pequeño programa WebAssembly llamado contrato. Los pares que almacenan copias ejecutan el mismo código para verificar y combinar las actualizaciones. Freenet no tiene cadena de bloques y los cambios en una sala no necesitan el consenso del resto de la red. Consulta [Cómo funciona River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Salas.** Cada sala de River tiene su propio contrato. Contiene la configuración firmada por el propietario, la lista de miembros, las expulsiones y un número limitado de mensajes recientes. Los [controles de mensajes](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) verifican cada mensaje con la clave del autor. Cada usuario tiene una identidad distinta en cada sala.
- **Admisión.** Los miembros pueden invitar a otras personas. Los propietarios de salas públicas también pueden habilitar la [admisión abierta](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Así, los recién llegados pueden presentar una prueba de trabajo para ingresar provisionalmente. La sala limita el número de autores provisionales y de mensajes de estos autores que conserva.
- **Moderación.** Las invitaciones forman un árbol con el propietario en la cima. Si un miembro invita a un amigo que luego invita a dos personas más, el primer miembro puede expulsar a cualquiera de los tres. River lo llama [moderación por árbol de invitaciones](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Diferencias

### Qué ocurre si se desconecta quien aloja la sala

Imaginemos que el creador de una sala apaga su portátil el fin de semana. Quien ya sea miembro de la sala en River puede seguir enviando mensajes. Mientras los pares tengan los datos de la sala, podrán verificar la firma del miembro y aplicar por sí mismos las reglas. Para cambiar una opción reservada al propietario sigue haciendo falta su firma.

En Bitsocial, el propietario también puede dejar apagado su portátil si ejecuta el nodo de la comunidad en otro equipo. Si se detiene el propio nodo, la comunidad pasa a ser de solo lectura. Los pares pueden seguir sirviendo la última versión publicada mientras siga vigente su registro firmado. No pueden renovar el registro ni aceptar respuestas. Consulta [Dónde se guardan las publicaciones y cuánto duran](/content-persistence/).

### Quién puede cambiar las reglas de publicación

El propietario de una sala de River puede modificar los ajustes que ofrece el contrato, como la cantidad de mensajes recientes que se conservan. Añadir una nueva forma de admitir miembros supone un cambio mayor. Cada par que valida la sala debe poder comprobar las mismas pruebas, así que el contrato debe definir cómo verificarlas.

Quien gestiona una comunidad de Bitsocial puede cambiar el [desafío](/custom-challenges/) en el nodo de la comunidad. Por ejemplo, [SpamBlocker](../anti-spam/spamblocker.md) puede dejar pasar una respuesta sin interrumpir la conversación y pedirle a quien publica el mismo enlace repetidamente que resuelva un CAPTCHA. El servicio puede cambiar su forma de detectar spam sin que cada par tenga que aprender a calcular la puntuación de riesgo.

**¿Por qué se pausa la publicación cuando el nodo se desconecta?** Un par puede verificar la firma de la publicación de ayer. No puede decidir si la respuesta de hoy supera un control antispam privado. Una aplicación de Freenet podría exigir la aprobación firmada de un servicio, pero ese servicio también tendría que estar en línea para emitir cada nueva aprobación.

Así pueden las comunidades de Bitsocial seguir el ritmo de la Web2 a medida que cambian las tácticas de quienes envían spam. Cada operador puede mejorar los controles y pedir menos pasos a los autores legítimos sin actualizar el protocolo.

### ¿Quién decide qué respuestas aparecen en tu perfil?

En River, los pares pueden comprobar si el mensaje de un miembro cumple las reglas de la sala. En Bitsocial, hasta el perfil de una sola persona puede ser una comunidad. Según el borrador de [BSIP-14](https://bsips.bitsocial.net/bsip-14/), si habilitas las respuestas en tu perfil, tú eliges los controles. El nodo de tu perfil puede aceptar respuestas aunque tengas el móvil apagado. Si ese nodo se desconecta, nadie puede añadir una respuesta.

### Participación y privacidad

Cualquiera que tenga la dirección de una sala pública de River puede leerla. Para escribir hay que ser admitido. En una sala privada, River cifra los mensajes, el nombre de la sala y los alias de los miembros. Los pares que almacenan la sala aún pueden ver cuántos miembros hay, quién invitó a quién y la hora aproximada de envío de los mensajes. Consulta el [modelo de privacidad de River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Las comunidades de Bitsocial son públicas. Un lector puede suscribirse en una aplicación sin entrar en una lista de miembros y un autor puede intentar publicar de inmediato. Aunque una comunidad solo deje escribir a quienes figuran en una lista de autorizados, cualquiera puede leer las publicaciones aceptadas. El propietario asigna los [roles de moderación](/local-moderation/) sin importar quién haya invitado a cada persona a la comunidad.

### Navegador

La interfaz web de River puede conectarse a un [par local de Freenet](https://freenet.org/quickstart/). La [demo en línea](https://freenet.org/try/) evita la instalación al usar un par gestionado por el equipo de Freenet. En ese caso, quien gestiona el par también aloja la sesión del usuario.

Una aplicación de Bitsocial puede ejecutar el par en una pestaña normal del navegador. Puede obtener publicaciones de otros pares y publicar directamente en la comunidad mediante pubsub. Consulta [Red entre pares en el navegador](/browser-p2p/).

## Comparación

| Pregunta                           | Freenet y River                                                                                  | Bitsocial                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Categoría                          | Plataforma de aplicaciones entre pares con una aplicación de chat en grupo                       | Red de comunidades entre pares                                                             |
| Identidad                          | Una clave de miembro distinta para cada sala de River                                            | Pares de claves de los usuarios que pueden usarse en varias comunidades                    |
| Dónde se guardan las publicaciones | Los mensajes recientes están en los datos de la sala que replican los pares de Freenet           | En el nodo de la comunidad y en los pares que distribuyen su contenido                     |
| Quién acepta las actualizaciones   | Los pares que ejecutan el contrato de la sala                                                    | El nodo de la comunidad                                                                    |
| Creador desconectado               | Los miembros pueden seguir chateando mientras los pares alojen la sala                           | Se puede seguir publicando si el nodo de la comunidad sigue en línea                       |
| Control del spam                   | Invitaciones o prueba de trabajo y límites para los miembros provisionales                       | Cada comunidad elige sus propias pruebas                                                   |
| Moderación                         | Los miembros pueden expulsar a cualquiera de su rama del árbol de invitaciones                   | Los propietarios asignan roles de moderación                                               |
| Privacidad                         | Salas públicas y salas privadas cifradas                                                         | Comunidades públicas                                                                       |
| Navegador                          | Interfaz web conectada a un par local o alojado por terceros                                     | Nodo de la red entre pares en una pestaña del navegador                                    |
| Principal ventaja y limitación     | La sala no requiere un servidor dedicado, pero los pares deben poder comprobar las mismas reglas | Controles personalizados en cada publicación, pero la comunidad necesita un nodo accesible |
