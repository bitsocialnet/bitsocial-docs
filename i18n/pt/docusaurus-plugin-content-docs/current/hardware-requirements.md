---
title: Requisitos de hardware
description: "O que exige um nó completo do Bitsocial, de um perfil ou poucos fóruns em um Raspberry Pi a uma comunidade com um milhão de comentários."
---

# Requisitos de hardware

Um nó completo do Bitsocial tem dois processos, um daemon [Kubo](https://github.com/ipfs/kubo) (IPFS) e um processo Node.js que executa o protocolo. Tanto o [`bitsocial-cli`](/developer-tools/cli/) quanto os aplicativos de desktop do [5chan](/apps/5chan/) e do [Seedit](/apps/seedit/) executam ambos para hospedar um perfil, alguns fóruns ou uma grande comunidade.

Consome bem menos que um nó IPFS típico. Só há texto, cada nó armazena apenas suas comunidades e os nós se encontram por rastreadores HTTP em vez da DHT do IPFS.

## Referência rápida

| Conteúdo do nó                                                             | RAM   | CPU                  | Armazenamento                                      | Exemplos                                         |
| -------------------------------------------------------------------------- | ----- | -------------------- | -------------------------------------------------- | ------------------------------------------------ |
| Um [perfil](#profiles-and-desktop-apps) ou algumas comunidades pequenas    | 2 GB  | 2 núcleos de 64 bits | 16 GB, de preferência SSD                          | Raspberry Pi 4 ou 5 (mínimo de 2 GB), VPS mínimo |
| Dezenas de fóruns ou uma comunidade com dezenas de milhares de comentários | 4 GB  | 4 núcleos            | SSD de 64 GB                                       | Raspberry Pi 5 (4 ou 8 GB) com SSD, VPS pequeno  |
| Uma comunidade com centenas de milhares de comentários até um milhão       | 16 GB | 4 núcleos ou mais    | SSD NVMe, cerca de 20 GB por milhão de comentários | Desktop, mini PC ou VPS médio                    |

Os [aplicativos de desktop](#profiles-and-desktop-apps) executam o mesmo nó e a tabela também vale para as comunidades que hospedam. São recomendações flexíveis com base nas medições abaixo, com margem para o sistema operacional e a primeira publicação após reiniciar, o momento de maior carga.

## Por que é mais leve que um nó IPFS típico

O README do Kubo recomenda pelo menos 6 GB de RAM e 2 núcleos. Boa parte vai para a DHT Amino para manter a tabela de rotas e anunciar novamente cada bloco armazenado. O Kubo estima cerca de 1 GiB de RAM por 20 milhões de itens. O Bitsocial dispensa a DHT.

- **Rastreadores em vez da DHT.** O Bitsocial configura o Kubo para enviar buscas e anúncios de conteúdo apenas a rastreadores HTTP (o `bitsocial-cli` traz seis por padrão). Registros de comunidades circulam via pubsub. Não há tabela de rotas nem varredura para renovar anúncios na DHT. Os rastreadores mantêm anúncios por 24 horas e o nó os renova. Veja [Protocolo ponto a ponto](/peer-to-peer-protocol/).
- **Apenas texto.** Cada publicação contém até 40 KB de texto assinado. Imagens e vídeos são links externos. O nó não armazena nem distribui mídia.
- **Só suas comunidades.** O nó mantém as comunidades hospedadas, não a rede inteira. Cada uma define sua [política de retenção](/content-persistence/) de publicações antigas.
- **Limpeza de páginas.** Cada atualização reescreve as páginas da comunidade. A cada hora o `bitsocial-cli` executa a coleta de lixo do Kubo para remover as antigas.

## Medições

As recomendações vêm do nó principal da equipe do Bitsocial e do teste de um fórum grande no [pkc-js](https://github.com/pkcprotocol/pkc-js), a biblioteca de protocolo de cada nó. As estimativas para Raspberry Pi usam esses dados de memória e disco, sem testes diretos no Pi.

| Nó                                                                 | Memória do Node.js                      | Memória do Kubo | Disco                                                           |
| ------------------------------------------------------------------ | --------------------------------------- | --------------- | --------------------------------------------------------------- |
| Nó principal, 75 comunidades, três dias após reiniciar             | Cerca de 630 MB mais uns 115 MB de swap | Cerca de 205 MB | Não medido                                                      |
| Teste, 2.000 tópicos e 62.298 comentários, primeira publicação     | Pico de 1,66 GB                         | Pico de 210 MB  | Não medido                                                      |
| Teste, 33.000 tópicos e 1.020.719 comentários, primeira publicação | Pico de 6,4 GB                          | Pico de 914 MB  | SQLite 1,9 GB, repositório do Kubo até 15,5 GB antes da limpeza |

![Pico de memória na primeira publicação — 62.298 comentários (Node.js 1.66 GB, Kubo 210 MB), 1.020.719 comentários (Node.js 6.4 GB, Kubo 914 MB)](/img/diagrams/hardware-requirements.svg)

Em outubro de 2026, com Kubo 0.43.1 e Node.js 22, os dois primeiros ciclos de publicação levaram 19,7 e 3,7 segundos com 62.298 comentários. Com um milhão levaram 18,9 minutos e cerca de 5 minutos. Após iniciar, o nó adiciona novamente cada comentário ao Kubo e reconstrói todas as páginas. Depois desse pico, o uso de memória cai.

## CPU

Dois núcleos de 64 bits bastam para nós pequenos porque Kubo e Node.js trabalham em paralelo. Uma CPU mais rápida reduz sobretudo a espera até os leitores verem novas publicações. Com um milhão de comentários cada ciclo levou minutos. Nesse porte prefira um desktop, mini PC ou VPS ao Raspberry Pi.

## Armazenamento

O espaço cresce com os comentários armazenados.

- **SQLite.** Um banco de dados por comunidade, cerca de 2 KB por comentário.
- **Kubo.** O repositório guarda comentários, páginas atuais e anteriores até a próxima limpeza de hora em hora.

Reserve cerca de 20 GB por milhão de comentários, incluindo picos. Um fórum que exclui tópicos antigos, por padrão após 48 horas no 5chan, ocupa pouco espaço mesmo com muita atividade.

Use um SSD. As gravações pequenas e aleatórias constantes do SQLite e do Kubo são lentas nos cartões microSD e os desgastam. No Raspberry Pi conecte um SSD USB 3 ou inicialize por ele. No Pi 5 também pode usar um HAT NVMe.

## Rede e disponibilidade

- **Banda.** Basta uma conexão de banda larga permanente. O tráfego é texto, com publicações assinadas, votos e páginas de publicações. O upload importa mais porque os leitores baixam páginas do nó. Leitores e [seeders](/content-persistence/#who-keeps-posts-online) dividem a carga conforme a comunidade cresce.
- **Disponibilidade.** Só um nó online responde aos desafios e aceita novas publicações. Use uma máquina sempre ligada.
- **Acessibilidade.** Verifique com `bitsocial reachability status` (`bitsocial-cli` 0.19.123 ou posterior) se nós de desktop e navegadores conseguem se conectar. `bitsocial reachability setup` encaminha portas via UPnP atrás de um roteador e obtém um certificado confiável para navegadores. Os seeders também permitem carregar no navegador comunidades atrás de roteadores domésticos.

## Sistema operacional

- Linux, macOS ou Windows de 64 bits. No Raspberry Pi use Raspberry Pi OS de 64 bits.
- Para instalar `bitsocial-cli` com npm use [uma versão compatível do Node.js](https://github.com/bitsocialnet/bitsocial-cli#readme) (a partir de 22.23.5 em 22.x, 24.22.3 em 24.x ou 26.15.1). A imagem Docker suporta `linux/amd64` e `linux/arm64`. Veja [Bitsocial CLI](/developer-tools/cli/).

## Perfis e aplicativos de desktop {#profiles-and-desktop-apps}

- **Perfis.** Segundo a minuta [BSIP-14](https://bsips.bitsocial.net/bsip-14/), um perfil é uma comunidade comum em que só o autor publica. É a menor unidade que um nó pode hospedar e se encaixa na primeira linha. Migrar de um RPC hospedado para um nó de perfil próprio no Raspberry Pi é a [via de saída](/flagship-bitsocial-app/#non-custodial-rpc) prevista pelo Bitsocial.
- **Aplicativos de desktop.** Os do 5chan e Seedit incluem o Kubo e executam o mesmo nó com o mesmo roteamento por rastreadores. Compartilham as comunidades que você abre enquanto estão ativos e precisam de um pouco mais de memória que o `bitsocial-cli` para a janela. A comunidade hospedada só fica online com o aplicativo aberto. Se outros dependem dela, use `bitsocial-cli` em uma máquina sempre ligada.
