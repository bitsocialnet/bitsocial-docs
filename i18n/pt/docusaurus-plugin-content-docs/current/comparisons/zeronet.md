---
title: "Bitsocial e ZeroNet"
description: "Comparação do ZeroNet e de seu fórum ZeroTalk com o Bitsocial quanto à hospedagem entre pares, permissões de publicação, controle de spam e o que acontece quando o proprietário fica offline."
---

# Bitsocial e ZeroNet

O [ZeroNet](https://github.com/HelloZeroNet/ZeroNet) permite que os visitantes de um site baixem seus arquivos uns dos outros e os forneçam ao próximo visitante. O [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) é um fórum baseado nessa rede, com tópicos, respostas e votos positivos, bem parecido com o [Seedit](/apps/seedit/).

Tanto no ZeroTalk quanto no Bitsocial, os leitores podem ajudar a manter uma discussão online. O que acontece se o nó do proprietário ficar offline? No ZeroTalk, autores já autorizados podem continuar publicando por meio de outros pares. No Bitsocial, os leitores ainda podem distribuir cópias, mas as novas respostas precisam esperar o nó da comunidade voltar.

## Como funciona o ZeroNet

- **Sites.** O endereço de um site deriva de uma chave pública. O proprietário assina um arquivo `content.json` que lista os arquivos do site e seus hashes. Os pares verificam a assinatura e os hashes antes de aceitar uma atualização. O ZeroNet usa os formatos de endereço e assinatura do Bitcoin sem registrar sites ou atualizações na blockchain do Bitcoin. Veja as [perguntas frequentes do ZeroNet](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Busca de pares.** O cliente local do ZeroNet consulta os rastreadores do BitTorrent para saber quais pares distribuem o site. Ele baixa os arquivos desses pares, os fornece a outros visitantes e obtém as alterações à medida que o site é atualizado. O navegador abre a interface web do cliente local.
- **Vários autores.** O proprietário do site pode autorizar outras chaves a assinar arquivos em diretórios específicos. As [regras do site para o conteúdo dos usuários](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents) podem restringir os nomes e tamanhos dos arquivos, definir quais emissores de certificados aceitar e bloquear autores específicos.
- **Publicações no fórum.** No [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk), cada autor tem um diretório com um arquivo `data.json`. Quando alguém responde, seu cliente [grava e publica a atualização](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). Os próprios pares podem verificar a assinatura e o certificado do autor de acordo com as regras do fórum.

## Diferenças

### Quem aceita uma resposta

![ZeroTalk — Autor → Arquivo assinado → Pares verificam. Bitsocial — Autor → Resposta assinada → Nó verifica.](/img/diagrams/zeronet.svg)

O proprietário de um fórum ZeroTalk define as regras com antecedência. Depois que o autor obtém um certificado de um emissor aceito, nem o emissor nem o proprietário do site precisam assinar cada resposta. Os pares que têm as regras do site podem aceitar diretamente o novo arquivo do autor. O proprietário mantém o controle sobre as alterações no próprio site, inclusive a escolha dos emissores de confiança.

No Bitsocial, o autor assina a resposta e a envia ao nó da comunidade. Esse nó verifica a publicação, executa o desafio da comunidade e decide se inclui a resposta. Outros pares podem divulgar o resultado, mas distribuir o conteúdo de uma comunidade não lhes dá autoridade para aceitar publicações em nome dela. Veja [Protocolo ponto a ponto](/peer-to-peer-protocol/).

### Controle de spam

A [configuração de exemplo do ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24) aceita certificados de `zeroid.bit` e `kxoid.bit` e atribui por padrão 20.000 bytes a cada autor. As regras podem conceder mais espaço a um autor ou bani-lo por completo. Quem está chegando precisa de um emissor em que o site confie, mesmo que muitos pares distribuam o fórum. Outros sites do ZeroNet podem escolher regras diferentes.

Os usuários do Bitsocial podem gerar um par de chaves localmente. Cada administrador de comunidade pode executar seu próprio código antes de aceitar uma publicação. Por exemplo, uma comunidade pode pedir que quem publica pela primeira vez resolva um captcha e dispensar quem já contribuiu. Veja [Desafios antispam personalizados](/custom-challenges/).

### O que continua online

Um par do ZeroNet mantém uma cópia local do site, inclusive o código que o exibe. O visitante pode reabrir offline as páginas baixadas. Um novo visitante ainda precisa de um par acessível que tenha os arquivos.

No Bitsocial, a comunidade e o aplicativo são independentes. O [5chan](/apps/5chan/) e o Seedit podem exibir a mesma comunidade com layouts diferentes. Se o nó da comunidade parar, os pares podem distribuir a última versão publicada enquanto o registro assinado continuar válido. Mesmo depois que o registro expirar, quem tiver o identificador de conteúdo de uma publicação ainda poderá recuperá-la se algum par a tiver guardado. Veja [Onde ficam as publicações e quanto tempo duram](/content-persistence/).

### Navegador

Na configuração habitual do ZeroNet, um cliente separado é executado no computador do visitante. Os aplicativos do Bitsocial podem executar um nó da rede ponto a ponto em uma aba do navegador. No computador, os usuários também podem ajudar a distribuir o conteúdo das comunidades que leem. Veja [Rede ponto a ponto no navegador](/browser-p2p/).

## Estado do projeto

O [último commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96) na branch padrão do repositório original do ZeroNet foi em 25 de janeiro de 2021. Esta comparação abrange esse cliente e o exemplo original do ZeroTalk. Forks como o [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) têm seu próprio histórico de desenvolvimento.

## Comparação

| Pergunta                       | ZeroNet e ZeroTalk                                                                               | Bitsocial                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Categoria                      | Sites ponto a ponto, inclusive fóruns                                                            | Rede de comunidades ponto a ponto                                                      |
| Identidade                     | Chaves do site e, no ZeroTalk, chaves certificadas dos autores                                   | Pares de chaves Ed25519 para usuários e comunidades                                    |
| Onde ficam as publicações      | Nos arquivos dos autores copiados pelos pares que distribuem o site                              | No nó da comunidade e nos pares que distribuem seu conteúdo                            |
| Quem aceita publicações        | Cada par verifica as regras assinadas do site                                                    | O nó da comunidade                                                                     |
| Controle de spam               | Emissores aceitos, limites de arquivos e banimentos no ZeroTalk                                  | Cada comunidade escolhe seus desafios                                                  |
| Nó do proprietário offline     | Autores certificados ainda podem publicar por meio dos pares                                     | Os pares podem distribuir cópias, mas as novas publicações precisam esperar            |
| Navegador                      | Interface web fornecida por um cliente local                                                     | Nó da rede ponto a ponto em uma aba do navegador                                       |
| Principal vantagem e limitação | É possível continuar publicando sem o proprietário, mas os novatos dependem de um emissor aceito | Verificações flexíveis em cada publicação, mas o nó da comunidade precisa estar online |
