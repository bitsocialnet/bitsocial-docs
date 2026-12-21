---
title: Moderação local, não proibições globais
description: O que Bitsocial quer dizer quando diz que a moderação permanece local.
---

# Moderação local, não proibições globais

Bitsocial não é isento de moderação. É moderação sem um superadministrador em nível de protocolo.

Os proprietários das comunidades ainda estabelecem regras para os seus próprios espaços. Os aplicativos ainda decidem o que indexar, classificar ou destacar. O que o Bitsocial não inclui é uma autoridade global que possa confiscar uma comunidade ou apagar uma identidade da própria rede.

Para uma explicação mais ampla e simples sobre propriedade da comunidade, publicação, desafios e assinaturas de moderadores, leia [Uma explicação completa para leigos do protocolo Bitsocial](./layman-protocol-explanation.md).

## Como funciona a moderação

- O proprietário de uma comunidade pode moderá-la
- Um aplicativo pode escolher o que indexa ou mostra
- Um usuário pode migrar para outra comunidade ou outro aplicativo

Se um aplicativo filtrar você, outro aplicativo ainda poderá optar por mostrar você. Se uma comunidade rejeitar você, outra comunidade poderá aceitá-lo ou você poderá criar a sua própria.

![Um post publicado — App A → Post filtrado, App B → Post visível](/img/diagrams/local-moderation.svg)

## Funções e permissões da comunidade

Os valores `owner`, `admin` e `moderator` de `community.roles` concedem permissões efetivas em uma única comunidade. No pkc-js 0.0.101 o nó aplica estas verificações às publicações assinadas recebidas via pubsub.

| Ação                                                                                                | Moderador | Administrador | Proprietário |
| --------------------------------------------------------------------------------------------------- | --------- | ------------- | ------------ |
| Moderar conteúdo, por exemplo remover publicações, bloquear tópicos e aprovar publicações pendentes | Sim       | Sim           | Sim          |
| Editar propriedades públicas como título, descrição, regras e recursos                              | Não       | Sim           | Sim          |
| Alterar `community.roles`                                                                           | Não       | Não           | Sim          |
| Editar o campo antigo `address`                                                                     | Não       | Não           | Sim          |
| Editar as configurações privadas `community.settings`, incluindo os desafios                        | Não       | Não           | Não          |

A moderação usa `createCommentModeration()` e as edições públicas da comunidade usam `createCommunityEdit()`. Ambas são publicações assinadas e passam pela troca de desafios da comunidade. Uma função não dispensa automaticamente os desafios, mas o operador do nó pode configurar exceções por função.

As verificações autenticam quem assina a publicação. Uma função pode ser atribuída a um endereço de autor derivado de uma chave ou a um domínio. O domínio deve corresponder ao nome declarado pelo autor e apontar para a chave de assinatura. Declarar um endereço não basta para obter suas permissões.

### Funções públicas e controle da hospedagem

As configurações privadas `community.settings` são editadas com `community.edit()` no nó que hospeda a comunidade, localmente ou por acesso RPC privilegiado ao nó. Incluem a configuração efetiva dos desafios. O registro público `community.challenges` apenas descreve os desafios configurados. Nem uma conta `owner` pode publicar alterações de configurações privadas via pubsub.

A função `owner` por si só não fornece a chave privada da comunidade nem acesso ao nó que a hospeda. Iniciar, parar ou excluir a comunidade hospedada também cabe à gestão do nó. A autoridade de edição local do operador independe da entrada da conta selecionada em `community.roles`. Para o controle de chaves consulte [Identidade e propriedade da comunidade](./identity-and-ownership.md).

A restrição ao proprietário se aplica a campos específicos, não a toda edição potencialmente destrutiva. Na versão 0.0.101 a verificação explícita cobre `roles` e o antigo `address`, mas não o campo público mais recente `name`. Não garante que toda propriedade ligada à identidade seja exclusiva do proprietário.

### Implementação e histórico

As [verificações de permissões do pkc-js](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542) e os [testes de edição de comunidades](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265) definem esses limites. Os [testes de dezembro de 2024](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f) de Rinse12 já distinguiam as três funções. Rinse12 confirmou na [issue 39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) que a edição remota de comunidades foi implementada.

## O que o Bitsocial evita

A Bitsocial evita o conhecido ponto de estrangulamento da plataforma onde uma empresa controla:

- o gráfico social
- o banco de dados de moderação
- a superfície da descoberta
- o namespace da conta

Esse ponto central é o que transforma uma decisão política de produto numa proibição em toda a rede.

## A compensação prática

A moderação local não significa que todos os aplicativos serão idênticos. Isso significa que as consequências da moderação permanecem no escopo:

- as regras da comunidade se aplicam dentro dessa comunidade
- as regras do aplicativo se aplicam dentro desse aplicativo
- nenhum dos dois se torna automaticamente lei protocolar

É isso que a “sem proibições globais” está a tentar preservar.
