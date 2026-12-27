---
title: Desafíos antispam personalizados
description: "Cómo pueden las comunidades de Bitsocial seguir mejorando los controles antispam y ahorrarles pasos a quienes publican."
---

# Desafíos antispam personalizados

Pulsas **Publicar** y se envía tu respuesta. Puede que acabes de superar un control antispam sin ver un solo CAPTCHA.

Un **desafío** es la comprobación que hace una comunidad antes de aceptar una publicación, una respuesta o un voto. **Cada comunidad puede aplicar cualquier control que sea capaz de programar.** Su nodo puede comprobar la antigüedad de la cuenta, la reputación, la dirección IP o una lista de usuarios autorizados. Puede pedir un código de invitación, una verificación por SMS, un pequeño pago o una prueba de que posees un token. También puede combinar varios controles.

## Cómo puede ahorrarte un paso SpamBlocker

Imagina que inicias sesión para publicar tu primera respuesta en una comunidad que usa [SpamBlocker](./anti-spam/spamblocker.md). Unos minutos después vuelves a responder. SpamBlocker comprueba la nueva respuesta y puede reutilizar tu inicio de sesión anterior. Si eso basta para pasar el control, puedes seguir conversando sin que te pida nada más.

![SpamBlocker comprueba ambas respuestas. Inicias sesión para la primera y la siguiente pasa sin que te pida nada más.](/img/diagrams/spamblocker-replies.svg)

La comunidad decide cuándo pedir una verificación. Una publicación de bajo riesgo puede pasar automáticamente. Quien publica el mismo enlace varias veces en poco tiempo quizá tenga que resolver un CAPTCHA o iniciar sesión. La comunidad puede rechazar directamente el contenido que probablemente sea spam. Sus reglas de conexión también pueden exigir que inicies sesión aunque la puntuación de riesgo sea baja.

## ¿Quién puede responder a tus publicaciones?

Según el borrador de [BSIP-14](https://bsips.bitsocial.net/bsip-14/), tu perfil es una comunidad en la que solo tú puedes abrir un hilo. Por defecto, los demás no pueden responder allí. Si habilitas las respuestas, **tú eliges cómo las comprueba tu perfil**.

Actualmente, Seedit crea perfiles en los que solo puede publicar su propietario. Imagina a dos personas que usan una aplicación que admite respuestas en los perfiles. Maya usa SpamBlocker para que los participantes habituales puedan responder sin volver a iniciar sesión. Leo solo acepta respuestas de quienes figuran en su lista de usuarios autorizados. Cada uno puede cambiar sus reglas sin afectar al otro.

Estas reglas se aplican a la conversación en tu perfil. Si compartes allí una copia de una publicación de un foro, el hilo original sigue sujeto a las reglas del foro.

## Por qué el nodo de la comunidad tiene que estar en línea

Los pares pueden compartir copias de las publicaciones aceptadas. Solo el nodo de la comunidad puede aceptar una nueva. Si se desconecta, **se pausa la publicación**. Un par con una copia de la conversación no tiene autorización para saltarse el control ni para sustituirlo por el suyo.

Así, quien gestiona la comunidad puede usar información privada, como el historial de intentos recientes, sin compartirla con todos los pares. Cada comunidad elige en qué servicios confiar y qué pedirles a sus autores.

![Mismo autor — Comunidad A → Resuelve un captcha, Comunidad B → Introduce un código](/img/diagrams/custom-challenges.svg)

## Seguir el ritmo de la Web2

Cuando quienes envían spam cambian de táctica, un sitio de la Web2 puede cambiar su forma de detectarlos. Una comunidad de Bitsocial tiene la misma libertad. Podría empezar a detectar enlaces repetidos y pedir solo a los autores de publicaciones sospechosas que resuelvan un CAPTCHA. Los participantes habituales podrían volver enseguida a la conversación.

El [protocolo](./layman-protocol-explanation.md) define cómo intercambian la aplicación y la comunidad un desafío y su respuesta. La aplicación decide cómo presentarlo. El operador puede seguir mejorando el código que decide **cuándo pedir una verificación**, sin esperar a que se actualice el protocolo ni pedir a otras comunidades que adopten las mismas reglas.
