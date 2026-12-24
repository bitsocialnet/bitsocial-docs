---
title: Mudar o endereço de uma comunidade
description: O que acontece com os posts existentes e com os leitores quando uma comunidade recebe um nome, muda de nome ou deixa de usá-lo.
---

# Mudar o endereço de uma comunidade

Mudar o endereço de uma comunidade não exclui os posts dela. Mas trocar um nome por outro diferente oculta os posts feitos com o nome antigo. Por isso, a comunidade pode parecer vazia mesmo que todos os posts ainda estejam no banco de dados dela.

O endereço de uma comunidade é o nome dela, como `cooking.bso`, ou a chave pública, se ela não tiver nome. A chave pública continua a mesma, seja qual for o nome. Mudar o nome e mudar o endereço são a mesma ação.

## O que acontece com os posts existentes

| Mudança                                                         | Posts feitos antes da mudança                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Adicionar um primeiro nome: da chave pública para `cooking.bso` | Continuam visíveis                                                                          |
| Trocar o nome: de `cooking.bso` para `recipes.bso`              | Os posts escritos para `cooking.bso` ficam ocultos                                          |
| Voltar ao nome antigo: de `recipes.bso` para `cooking.bso`      | Os posts escritos para `cooking.bso` voltam, e os escritos para `recipes.bso` ficam ocultos |
| Deixar de usar o nome: de `cooking.bso` para a chave pública    | Continuam visíveis                                                                          |

Os posts ocultos também deixam de contar no número de respostas e nas estatísticas da comunidade. Os posts feitos antes de a comunidade ter qualquer nome continuam visíveis em todos os casos.

## Por que um nome novo oculta os posts antigos

Cada post leva a assinatura criptográfica do autor, e essa assinatura inclui o nome da comunidade para a qual ele foi escrito. Os aplicativos rejeitam um post assinado para um nome quando ele aparece em uma comunidade com outro nome. Por isso, o nó da comunidade deixa esses posts de fora.

O proprietário não pode atualizar os posts antigos, porque só os autores podem assiná-los. Se uma comunidade não tem nome, não há nome para comparar, então os aplicativos verificam a chave pública dela.

## O que acontece com os leitores

- **Quem abre a comunidade pelo nome antigo** não acompanha a mudança. O aplicativo recusa atualizações que trazem o nome novo, e a pessoa não consegue publicar com o nome antigo. Ela precisa abrir a comunidade pelo nome novo ou pela chave pública.
- **Quem abre pela chave pública** acompanha a mudança automaticamente.

## Antes de mudar

1. **Escolha o nome cedo.** Adicionar um primeiro nome é seguro a qualquer momento. Trocá-lo oculta todos os posts feitos com ele.
2. **Primeiro, aponte o nome novo para a sua comunidade.** Coloque a chave pública da comunidade no registro `bitsocial` do nome. Enquanto o registro não estiver correto, ninguém consegue abrir a comunidade pelo nome novo.
3. **Anuncie o endereço novo** enquanto as pessoas ainda conseguem ler a comunidade no antigo.
4. **Continue sendo proprietário do nome antigo.** Você precisa dele se quiser voltar atrás, e assim ninguém mais pode usá-lo em outra comunidade.

A mudança pode ser feita no nó que hospeda a comunidade ou por uma conta com a função `owner`. Veja [Funções e permissões da comunidade](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## Se os seus posts desapareceram

Se a comunidade parece vazia depois de um nome novo, há duas formas de trazer os posts de volta:

- **Voltar ao nome antigo.** Os posts feitos com ele reaparecem, e os feitos com o nome mais recente ficam ocultos.
- **Deixar de usar o nome e usar a chave pública.** Os posts feitos com todos os nomes da comunidade aparecem juntos. A partir daí, as pessoas precisam abrir a comunidade pela chave pública.

## Passar de `.eth` para `.bso`

Esta é a única mudança de endereço que pode levar à exclusão de posts. Antes, `cooking.eth` e `cooking.bso` eram tratados como o mesmo nome, mas agora são nomes separados, que podem ter proprietários diferentes.

Na primeira vez que uma comunidade inicia com o pkc-js 0.0.169 ou posterior, uma atualização única do banco de dados exclui para sempre os posts escritos para qualquer nome `.eth` que não seja o nome atual da comunidade, junto com todas as respostas a eles.

O nó exclui seu próprio backup assim que a atualização é concluída com sucesso. Para guardar uma cópia desses posts, pare o nó e copie você mesmo o banco de dados da comunidade antes de atualizar.

A atualização também remove edições e ações de moderação feitas com esses nomes, incluindo banimentos de autores. Depois, verifique seus banimentos e aplique-os de novo se necessário.

As mudanças de nome posteriores não repetem essa exclusão.

## Referência técnica

As regras exatas, incluindo os códigos de erro e como os registros são verificados, estão na documentação do pkc-js sobre [nomes e endereços](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
