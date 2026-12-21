---
title: "Bitsocial e Aether"
description: "Comparação dos fóruns de discussão ponto a ponto do Aether com o Bitsocial quanto à eleição de moderadores, à filtragem local, à prova de trabalho e ao tempo que as publicações ficam online."
---

# Bitsocial e Aether

O [Aether](https://getaether.net/) é um aplicativo de discussão ponto a ponto com fóruns temáticos, conversas organizadas em tópicos e votos. Assim como o [Seedit](/apps/seedit/), permite criar uma comunidade sem pedir espaço para hospedá-la ao operador de uma plataforma.

As decisões dos moderadores têm efeitos diferentes nos dois sistemas. No Aether, duas pessoas podem ter a mesma cópia de um tópico e discordar sobre quais respostas ocultar. No Bitsocial, o nó da comunidade decide desde o início quais respostas farão parte do tópico.

## Como funciona o Aether

- **Replicação.** Os pares do Aether tentam manter uma cópia dos textos recentes da rede, inclusive publicações de fóruns que o leitor nunca abriu. Eles trocam alterações quando se conectam. Cada cliente monta sua própria visualização dos fóruns e tópicos a partir desses dados compartilhados. Veja a [visão geral técnica do Aether](https://getaether.net/docs/tech/).
- **Identidade e spam.** Os usuários assinam suas contribuições com um par de chaves. Toda alteração, até mesmo um voto, também inclui uma prova de trabalho baseada no Hashcash. O remetente gasta tempo de processamento para gerá-la e os pares a verificam antes de aceitar a alteração.
- **Retenção.** O cliente [adota 180 dias por padrão](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88) tanto para o histórico da rede quanto para o local. Quando um par atinge seu limite de tempo ou espaço, começa a descartar os conteúdos cuja última atividade é mais antiga.
- **Moderação.** Quem cria o fórum pode nomear moderadores. Suas ações aparecem em um registro público e o leitor pode desativar um moderador localmente. No [modelo de moderação do Aether](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337), as escolhas do leitor têm prioridade sobre as configurações padrão do fórum.

## Diferenças

### O que acontece quando um moderador remove uma resposta

![Aether — O leitor decide (A vê a resposta, B a oculta). Bitsocial — Remoção aceita (A vê a remoção, B vê a remoção).](/img/diagrams/aether.svg)

Imagine que um moderador remova uma resposta por fugir do assunto. O Aether distribui a ação de moderação junto com a discussão. Para quem confia nesse moderador, a resposta fica oculta. Quem o desativou ainda pode vê-la em sua cópia. Ambos podem continuar no mesmo fórum.

No Bitsocial, o nó da comunidade verifica a solicitação assinada do moderador de acordo com as funções atribuídas pelo proprietário. Se aceitar a remoção, a comunidade publica a alteração para todos. Quem salvou a resposta original ainda pode ter uma cópia. Cada aplicativo também pode filtrar o que exibe. Veja [Moderação local](/local-moderation/).

### Quem escolhe os moderadores

As [regras eleitorais do Aether](https://getaether.net/docs/faq/voting_and_elections/) descrevem uma votação contínua. Os participantes podem votar para adicionar ou remover um moderador. Os votos são públicos e valem por seis meses. O resultado define a opção padrão para leitores que não fizeram sua própria escolha. A [aba Eleições no código-fonte publicado do cliente](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10) ainda exibe apenas um conteúdo provisório. As perguntas frequentes descrevem o processo previsto, mas essa versão da aba não permite votar.

No Bitsocial, o proprietário escolhe os moderadores de sua comunidade. Duas comunidades com equipes de moderação diferentes podem disputar o mesmo tema no [diretório](/directories/) de um aplicativo. Se outra comunidade conquistar a rota `/s/funny` no Seedit, os novos visitantes chegarão a ela. A comunidade anterior mantém seus moderadores, publicações e endereço.

### Onde o spam é bloqueado

O Aether encarece as publicações em massa ao exigir trabalho computacional para cada alteração. Depois que uma publicação passa pelas verificações da rede, os pares podem copiá-la mesmo que seus leitores a ocultem. No Bitsocial, cada comunidade pode executar um [desafio](/custom-challenges/) diferente antes de uma publicação entrar no feed. Uma pode pedir um captcha e outra consultar uma lista de autores autorizados. As publicações rejeitadas ficam de fora dos dados publicados pela comunidade.

### O que cada leitor precisa armazenar

A ampla replicação do Aether permite ao leitor abrir outro fórum com dados que já estão no disco. Isso também significa que uma nova instalação precisa recuperar a atividade de muito mais fóruns do que aqueles que o leitor acompanha.

Um cliente do Bitsocial busca as comunidades e os tópicos que o leitor abre. O nó da comunidade e os pares que distribuem o conteúdo o fornecem. Cada comunidade escolhe sua política de retenção, então um fórum de imagens efêmeras e um fórum com anos de histórico podem usar o mesmo protocolo. Para novas publicações, o nó da comunidade precisa estar acessível. Veja [Onde ficam as publicações e quanto tempo duram](/content-persistence/).

## Estado do projeto

A última entrada no [histórico de alterações do cliente para desktop](https://getaether.net/docs/changelog/) do Aether é `2.0.0.dev.15`, de novembro de 2020. O [último commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71) na branch padrão do cliente original foi em julho de 2021. Não se sabe quantos pares ainda trocam publicações.

## Comparação

| Pergunta                       | Aether                                                                                                | Bitsocial                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Categoria                      | Aplicativo de discussão ponto a ponto                                                                 | Rede de comunidades ponto a ponto                                                        |
| Identidade                     | Pares de chaves dos usuários                                                                          | Pares de chaves Ed25519 para usuários e comunidades                                      |
| O que um par guarda            | Textos recentes de vários fóruns                                                                      | Conteúdo das comunidades que lê ou ajuda a distribuir                                    |
| Publicação                     | Os pares trocam alterações assinadas diretamente                                                      | O nó da comunidade aceita ou rejeita cada publicação                                     |
| Controle de spam               | Prova de trabalho em cada alteração                                                                   | Desafios escolhidos por cada comunidade                                                  |
| Moderação                      | Ações públicas que os leitores podem ignorar localmente                                               | Os proprietários atribuem funções e o nó da comunidade aplica as decisões                |
| Retenção                       | 180 dias por padrão, conforme os limites locais                                                       | Cada comunidade define sua política                                                      |
| Navegador                      | Cliente para desktop com um par integrado                                                             | Nó da rede ponto a ponto em uma aba do navegador                                         |
| Principal vantagem e limitação | Os leitores podem escolher moderadores, mas os pares copiam também discussões que não lhes interessam | Os leitores escolhem o que baixar, mas as novas publicações dependem do nó da comunidade |
