---
title: Desafios antispam personalizados
description: "Como as comunidades do Bitsocial podem continuar aprimorando as verificações de spam e exigir menos de quem publica."
---

# Desafios antispam personalizados

Você toca em **Publicar** e sua resposta aparece. Talvez você tenha acabado de passar por uma verificação de spam sem ver nenhum CAPTCHA.

Um **desafio** é a verificação que a comunidade faz antes de aceitar uma publicação, resposta ou voto. **Cada comunidade pode executar qualquer verificação que consiga implementar em código.** Seu nó pode conferir a idade da conta, a reputação, o endereço IP ou uma lista de usuários autorizados. Pode pedir um código de convite, uma confirmação por SMS, um pequeno pagamento ou uma prova de posse de tokens. Também pode combinar várias verificações.

## Como o SpamBlocker pode poupar uma etapa

Imagine que você faça login para publicar sua primeira resposta em uma comunidade que usa o [SpamBlocker](./anti-spam/spamblocker.md). Alguns minutos depois, você responde de novo. O SpamBlocker verifica a nova resposta e pode aproveitar o login anterior. Se isso bastar para aprovar a resposta, você continua a conversa sem precisar fazer mais nada.

![O SpamBlocker verifica as duas respostas. Você faz login para enviar a primeira e a próxima passa sem nenhuma solicitação adicional.](/img/diagrams/spamblocker-replies.svg)

A comunidade escolhe quando pedir uma confirmação. Uma publicação de baixo risco pode passar automaticamente. Quem envia o mesmo link várias vezes em pouco tempo talvez precise resolver um CAPTCHA ou fazer login. A comunidade pode recusar de imediato o que parece ser spam. As regras de conexão também podem exigir login mesmo quando a pontuação de risco é baixa.

## Quem pode responder às suas publicações?

Segundo a proposta [BSIP-14](https://bsips.bitsocial.net/bsip-14/), seu perfil é uma comunidade em que só você pode iniciar uma discussão. Por padrão, as outras pessoas não podem responder ali. Se você ativar as respostas, **você escolhe como seu perfil as verifica**.

Atualmente, o Seedit cria perfis em que só o proprietário pode publicar. Imagine duas pessoas que usam um aplicativo que permite respostas nos perfis. Maya usa o SpamBlocker para que os participantes frequentes possam responder sem fazer login de novo. Leo só aceita respostas de quem está em sua lista de usuários autorizados. Cada um pode mudar suas regras sem afetar o outro.

Essas regras valem para a discussão no seu perfil. Se você compartilhar ali uma cópia de uma publicação de um fórum, a discussão original continuará seguindo as regras do fórum.

## Por que o nó da comunidade precisa estar online

Os pares podem distribuir cópias das publicações aceitas. Só o nó da comunidade pode aceitar uma nova. Se ele ficar offline, **as novas publicações ficam suspensas**. Um par com uma cópia da conversa não tem autorização para pular a verificação ou substituí-la pela sua.

Essa escolha permite que o administrador use informações privadas, como o histórico de tentativas recentes, sem compartilhá-las com todos os pares. Cada comunidade decide em quais serviços confiar e o que exigir dos autores.

![Mesmo autor — Comunidade A → Resolva o captcha, Comunidade B → Digite um código](/img/diagrams/custom-challenges.svg)

## Como acompanhar a Web2

Quando os spammers mudam de tática, um site da Web2 pode mudar a forma de identificá-los. Uma comunidade do Bitsocial tem a mesma liberdade. Ela pode começar a detectar links repetidos e pedir apenas aos autores de publicações suspeitas que resolvam um CAPTCHA. Quem participa regularmente pode voltar direto à conversa.

O [protocolo](./layman-protocol-explanation.md) define como o aplicativo e a comunidade trocam o desafio e a resposta. O aplicativo decide como apresentar o desafio. O administrador pode continuar aprimorando o código que decide **quando pedir uma confirmação**, sem esperar uma atualização do protocolo ou pedir a outras comunidades que adotem as mesmas regras.
