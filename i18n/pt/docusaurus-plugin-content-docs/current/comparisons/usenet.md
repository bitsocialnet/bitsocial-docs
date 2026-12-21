---
title: "Bitsocial e Usenet"
description: "Comparação dos grupos de discussão da Usenet com as comunidades do Bitsocial quanto à criação de grupos, à moderação de respostas e à disponibilidade das conversas quando um servidor sai do ar."
---

# Bitsocial e Usenet

A [Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) é uma rede pública de discussão organizada em grupos temáticos chamados grupos de notícias. Duas pessoas podem ler o mesmo tópico e responder uma à outra por meio de servidores de notícias diferentes. Em um aplicativo do Bitsocial como o [Seedit](/apps/seedit/), os leitores também podem obter cópias de um tópico de pares diferentes.

A diferença aparece quando alguém responde. Em um grupo de notícias sem moderação, vários servidores podem aceitar novas publicações de forma independente. No Bitsocial, toda resposta é enviada ao nó da própria comunidade para aprovação.

## Como funciona a Usenet

- **Grupos de notícias.** O leitor se conecta a um servidor de notícias e vê os grupos que ele oferece. Os leitores de notícias e os servidores usam o [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html) (NNTP) para trocar publicações, chamadas de artigos.
- **Tópicos.** Cada artigo tem um `Message-ID` exclusivo. O [cabeçalho `References`](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10) de uma resposta lista os identificadores dos artigos anteriores para que os leitores de notícias possam reconstruir a conversa.
- **Distribuição.** Os servidores [repassam os artigos](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6) a outros servidores interessados naqueles grupos. Um servidor pode receber o mesmo artigo por vários caminhos e usar seu identificador para descartar duplicatas.
- **Moderação.** Em um grupo moderado, os artigos são enviados a um [moderador](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) para aprovação antes da distribuição. Os servidores também podem filtrar artigos localmente, mesmo em grupos sem moderação.

## Diferenças

### Criar um grupo

Imagine que você queira criar um grupo sobre conserto de rádios antigos. Você pode adicioná-lo ao seu servidor de notícias. Uma [mensagem de controle `newgroup`](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1) pede aos outros servidores que também criem o grupo. Cada operador [decide se atende à solicitação](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1). Quem usa um servidor que não oferece o grupo precisa de outra forma de acessá-lo.

No Bitsocial, você cria um [par de chaves para a comunidade](/identity-and-ownership/), inicia o nó da comunidade e compartilha o endereço dela. Os leitores podem acessá-la diretamente, mesmo que nenhum aplicativo a inclua em um [diretório](/directories/).

### Quem pode bloquear o spam

![Grupo sem moderação — A exibe o anúncio, B o oculta. Bitsocial — Nó recusa anúncio, A sem anúncio, B sem anúncio.](/img/diagrams/usenet.svg)

Se um servidor da Usenet filtrar um anúncio de uma loja de rádios, os leitores de outro servidor ainda poderão vê-lo. Em um grupo moderado, o moderador pode rejeitar o anúncio antes que ele circule.

Uma comunidade do Bitsocial pode executar um [desafio](/custom-challenges/) a cada resposta, como um captcha para quem publica pela primeira vez. Se o nó rejeitar a resposta, ela nunca fará parte do tópico da comunidade. Os [moderadores](/local-moderation/) também podem remover publicações mais tarde.

### Quando um servidor sai do ar

Se o seu provedor de acesso à Usenet encerrar as atividades, você pode continuar publicando por meio de outro servidor que ofereça o grupo e permita publicações. Alguns artigos podem estar faltando em tópicos antigos. Os servidores podem definir [períodos de retenção](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) diferentes para o mesmo grupo.

Se o nó de uma comunidade do Bitsocial ficar offline, toda a comunidade fica disponível apenas para leitura. Os pares podem [continuar distribuindo a versão mais recente](/content-persistence/) enquanto o registro assinado estiver válido. O proprietário pode reiniciar o nó em outra máquina com a mesma chave e os mesmos dados.

## Comparação

| Pergunta                       | Usenet                                                                              | Bitsocial                                                                               |
| ------------------------------ | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Categoria                      | Grupos de notícias públicos em servidores de notícias interconectados               | Rede de comunidades ponto a ponto                                                       |
| Identidade do grupo            | Um nome compartilhado entre servidores                                              | Um par de chaves da comunidade                                                          |
| Como encontrar os grupos       | Grupos oferecidos pelo servidor do leitor                                           | Endereços diretos e diretórios dos aplicativos                                          |
| Onde ficam as publicações      | Cópias nos servidores participantes                                                 | No nó da comunidade e nos pares que distribuem seu conteúdo                             |
| Quem aceita respostas          | Os servidores que permitem publicar, com aprovação prévia nos grupos moderados      | O nó da comunidade                                                                      |
| Controle de spam               | Filtros dos servidores e moderação opcional do grupo                                | Cada comunidade escolhe seus desafios                                                   |
| Interrupções do serviço        | Os leitores podem mudar para outro servidor que ofereça o grupo                     | As novas publicações precisam esperar o nó da comunidade voltar                         |
| Principal vantagem e limitação | Há várias formas de publicar, mas os servidores podem mostrar históricos diferentes | Um único conjunto de regras de publicação, mas um nó específico precisa estar acessível |
