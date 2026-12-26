---
title: "Bitsocial e Freenet"
description: "Comparação da Freenet e de seu aplicativo de bate-papo River com o Bitsocial quanto à hospedagem, moderação, privacidade e quem pode aceitar mensagens quando o criador de uma sala está offline."
---

# Bitsocial e Freenet

A [Freenet](https://freenet.org/) é uma rede ponto a ponto para executar aplicativos. Em seu aplicativo de bate-papo em grupo, o [River](https://github.com/freenet/river), cada sala tem um proprietário, membros e regras. Os pares da Freenet armazenam os dados da sala e verificam as novas mensagens, por isso os membros podem continuar conversando quando o criador está offline. Uma comunidade do Bitsocial também pode ter muitos pares distribuindo suas publicações, mas só o nó da própria comunidade pode aceitar uma nova. **O Bitsocial adotou esse modelo para que cada comunidade possa usar qualquer verificação antispam que consiga implementar em código.**

![Os pares do River verificam as mensagens mesmo com o proprietário offline. O nó do Bitsocial executa as verificações da comunidade. Se ele parar, as publicações ficam suspensas, mas os pares ainda podem distribuir cópias.](/img/diagrams/freenet.svg)

Dois projetos já usaram o nome Freenet. Esta página trata da rede chamada originalmente de Locutus, que adotou o nome Freenet em 2023. A rede anterior de publicação anônima continua como [Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## Como funciona a Freenet

- **Contratos.** Um aplicativo define seus dados e as regras para alterá-los em um pequeno programa WebAssembly chamado contrato. Os pares que armazenam cópias executam o mesmo código para verificar e combinar as atualizações. A Freenet não usa blockchain e uma alteração em uma sala dispensa o consenso do restante da rede. Veja [Como funciona o River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Salas.** Cada sala do River tem seu próprio contrato. Ele contém as configurações assinadas pelo proprietário, a lista de membros, os banimentos e um número limitado de mensagens recentes. As [verificações de mensagens](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166) validam cada mensagem com a chave do autor. Cada usuário tem uma identidade diferente em cada sala.
- **Entrada.** Os membros podem convidar outras pessoas. Os proprietários de salas públicas também podem ativar a [admissão aberta](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91). Assim, um recém-chegado pode apresentar uma prova de trabalho para entrar provisoriamente. A sala limita o número de autores provisórios e de mensagens desses autores que mantém.
- **Moderação.** Os convites formam uma árvore com o proprietário no topo. Se um membro convida um amigo que depois convida mais duas pessoas, o primeiro membro pode banir qualquer uma das três. O River chama isso de [moderação por árvore de convites](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Diferenças

### O que acontece quando quem hospeda a sala fica offline

Imagine que o criador de uma sala desligue o notebook no fim de semana. Quem já é membro da sala no River ainda pode enviar uma mensagem. Enquanto os pares tiverem os dados da sala, eles mesmos poderão verificar a assinatura do membro e aplicar as regras. Alterar uma configuração reservada ao proprietário ainda exige a assinatura dele.

No Bitsocial, o proprietário também pode deixar o notebook desligado se executar o nó da comunidade em outro lugar. Se o próprio nó parar, a comunidade fica disponível apenas para leitura. Os pares podem continuar distribuindo a última versão publicada enquanto o registro assinado estiver válido. Eles não podem renovar o registro nem aceitar respostas. Veja [Onde ficam as publicações e quanto tempo duram](/content-persistence/).

### Quem pode mudar as regras de publicação

O proprietário de uma sala do River pode mudar as configurações previstas no contrato, como o número de mensagens recentes a guardar. Adicionar uma nova forma de admitir membros é uma mudança maior. Cada par que valida a sala precisa poder conferir as mesmas provas, então o contrato deve definir como verificá-las.

No Bitsocial, o administrador pode mudar o [desafio](/custom-challenges/) no nó da comunidade. Por exemplo, o [SpamBlocker](../anti-spam/spamblocker.md) pode liberar uma resposta sem interromper a conversa e pedir a quem publica o mesmo link repetidamente que resolva um CAPTCHA. O serviço pode mudar a forma de detectar spam sem precisar ensinar cada par a calcular a pontuação.

**Por que suspender as publicações quando o nó fica offline?** Um par pode verificar a assinatura da publicação de ontem. Ele não tem como saber se a resposta de hoje passa em uma verificação privada de spam. Um aplicativo da Freenet poderia exigir uma aprovação assinada por um serviço, mas esse serviço também precisaria estar online a cada nova aprovação.

Assim, as comunidades do Bitsocial podem acompanhar a Web2 à medida que mudam as táticas de spam. Cada administrador pode aprimorar as verificações e exigir menos de quem publica de boa-fé sem precisar atualizar o protocolo.

### Quem decide quais respostas aparecem no seu perfil?

No River, os pares podem verificar se a mensagem de um membro segue as regras da sala. Na Bitsocial, até o perfil de uma única pessoa pode ser uma comunidade. Segundo a proposta [BSIP-14](https://bsips.bitsocial.net/bsip-14/), se você ativar as respostas no seu perfil, você escolhe as verificações. O nó do seu perfil pode aceitar respostas mesmo com o celular desligado. Se esse nó ficar offline, ninguém poderá adicionar uma resposta.

### Participação e privacidade

Qualquer pessoa com o endereço de uma sala pública do River pode ler suas mensagens. Para escrever, é preciso ser admitido. Em uma sala privada, o River criptografa as mensagens, o nome da sala e os apelidos dos membros. Os pares que armazenam a sala ainda podem ver o número de membros, quem convidou quem e o horário aproximado de envio das mensagens. Veja o [modelo de privacidade do River](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

As comunidades do Bitsocial são públicas. Um leitor pode se inscrever em um aplicativo sem entrar em uma lista de membros e um autor pode tentar publicar imediatamente. Mesmo que uma comunidade só permita escrever a quem está em uma lista de autorizados, qualquer pessoa pode ler as publicações aceitas. O proprietário atribui [funções de moderação](/local-moderation/) independentemente de quem trouxe cada pessoa para a comunidade.

### Navegador

A interface web do River pode se conectar a um [par local da Freenet](https://freenet.org/quickstart/). A [demonstração online](https://freenet.org/try/) dispensa a instalação ao usar um par operado pela equipe da Freenet. Nesse caso, o operador também hospeda a sessão do usuário.

Um aplicativo do Bitsocial pode executar o par em uma aba comum do navegador. Ele pode buscar publicações em outros pares e publicar diretamente na comunidade via pubsub. Veja [Rede ponto a ponto no navegador](/browser-p2p/).

## Comparação

| Pergunta                       | Freenet e River                                                                              | Bitsocial                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Categoria                      | Plataforma de aplicativos ponto a ponto com um aplicativo de bate-papo em grupo              | Rede de comunidades ponto a ponto                                                           |
| Identidade                     | Uma chave de membro diferente por sala do River                                              | Pares de chaves dos usuários que podem ser usados em várias comunidades                     |
| Onde ficam as publicações      | Mensagens recentes nos dados da sala replicados pelos pares da Freenet                       | No nó da comunidade e nos pares que distribuem seu conteúdo                                 |
| Quem aceita atualizações       | Os pares que executam o contrato da sala                                                     | O nó da comunidade                                                                          |
| Criador offline                | Os membros podem continuar conversando enquanto os pares hospedarem a sala                   | É possível continuar publicando se o nó da comunidade permanecer online                     |
| Controle de spam               | Convites ou prova de trabalho e limites para membros provisórios                             | Cada comunidade escolhe seus desafios                                                       |
| Moderação                      | Os membros podem banir qualquer pessoa em seu ramo da árvore de convites                     | Os proprietários atribuem funções de moderação                                              |
| Privacidade                    | Salas públicas e salas privadas criptografadas                                               | Comunidades públicas                                                                        |
| Navegador                      | Interface web conectada a um par local ou hospedado por terceiros                            | Nó da rede ponto a ponto em uma aba do navegador                                            |
| Principal vantagem e limitação | A sala dispensa um servidor dedicado, mas os pares precisam poder verificar as mesmas regras | Verificações personalizadas em cada publicação, mas a comunidade precisa de um nó acessível |
