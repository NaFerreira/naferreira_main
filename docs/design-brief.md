# Design brief, naferreira_main

> Selo 🟡 PLANEJADO. Direção visual derivada da tasteskill 2.5 instalada, com as decisões sorteadas pelos scripts da própria skill.

**Data:** 2026-12-14
**Tipo de página:** `service` (pessoas contratam um serviço), `site-kind: other`
**O que é vendido:** desenvolvimento de sites e landing-pages para pequenos negócios
**Ação principal:** falar no WhatsApp
**Idiomas:** português em `/`, inglês em `/en/`

---

## 1. Estilo

Estúdio técnico que mostra trabalho de verdade. Superfície branca, tipografia neo-grotesca precisa, vermelho de sinal usado só como acento e ação. Nada de gradiente, vidro, neon ou cartão flutuante genérico. A página parece um dossiê de trabalho: cada seção prova uma coisa com uma imagem do projeto e uma frase.

Referências de nível: figma.com e x.ai — claro, denso, com o produto aparecendo em tamanho real.

**Duas regras transversais:** SEO técnico on-page em todas as seções (HTML semântico, metadados, dados estruturados) e **mobile first** — o layout nasce em 375 px e cresce; nenhuma decisão de desktop pode quebrar o celular.


**Como a skill decide:** os scripts sortearam hero `split`, paleta `white-signal-red`, tipografia `geist` e dois momentos (`pinned-chapters` e `word-highlight`). Essas escolhas estão registradas em `.taste-skill/` e valem como decisão, não como sugestão.

---

## 2. Paleta

| Token | Valor | Uso |
|---|---|---|
| `--p-bg` | `#ffffff` | Fundo principal |
| `--p-surface` | `#f2f2f2` | Faixas alternadas, molduras |
| `--p-ink` | `#0a0a0a` | Texto |
| `--p-muted` | `#6b6b6b` | Texto secundário, legendas de tecnologia |
| `--p-accent` | `#d92b21` | Acento: etiquetas de categoria, palavra destacada, linha ativa |
| `--p-action` | `#d92b21` | Botão principal e links de ação |
| `--p-inv-bg` | `#000000` | Seção escura do statement |

**Por que serve a um estúdio:** o branco deixa o trabalho falar; o vermelho de sinal marca o que é ação (contratar, ver projeto) sem virar decoração. Contraste de texto ≥ 4.5:1 em todos os pares.

**Proibido:** violeta/lilás em qualquer tom, gradiente como fundo de seção, vidro fosco.

---

## 3. Tipografia

| Papel | Fonte | Regra |
|---|---|---|
| Display e texto | Geist (Google Fonts, 400 a 700) | Títulos em 400, `letter-spacing` `-0.045em` no hero e `-0.035em` nos internos |
| Tamanhos | Escala do `system.css` | h1 72 px em 1440, 40 px em 390, entrelinha 1.02 |
| Texto corrido | 17 a 20 px | Máximo 42 caracteres por linha no lead |

Títulos em caixa de frase, nunca em caixa alta. Nenhuma palavra em itálico decorativo.

---

## 4. Dials

A tasteskill 2.5 aposentou os nomes VARIANCE, MOTION e DENSITY. Tradução para o que a versão instalada controla:

| Dial antigo | Valor | Como aparece na página |
|---|---|---|
| VARIANCE | 6 de 10 | Hero em split; cada seção usa uma composição própria (lista, grade, passos, painel de chat, bloco escuro). Nunca duas seções com a mesma forma. |
| MOTION | 5 de 10 | Entrada do hero uma vez, micro-interações de hover e dois momentos: `pinned-chapters` nos passos e `word-highlight` no statement. |
| DENSITY | 7 de 10 | Conteúdo denso em uma ideia por tela, 60 a 80 palavras por seção fora de interface. Seções de 1 a 2 telas. |

Tudo respeita `prefers-reduced-motion`: sem movimento, conteúdo sempre visível.

---

## 5. Estrutura de seções

Página única com âncoras. Cada item é uma seção com um `h2` e uma ideia.

| # | Seção | Id | Altura | Composição |
|---|---|---|---|---|
| 1 | Navegação | — | topo fixo | Lista plana de 5 âncoras, seletor PT/EN e botão de WhatsApp |
| 2 | Abertura | `#inicio` | 1 tela | Split: texto à esquerda, captura real de projeto em moldura arredondada à direita, com um cartão de fato real ("2 projetos em uso real") |
| 3 | Serviços | `#servicos` | 1 tela | Lista de 4 itens, uma linha cada, sem preços: site vitrine, agendamento, chatbot, SEO técnico on-page |
| 4 | Statement | `#seo` | 1 tela | Faixa escura com frase grande em duas cores; o momento `word-highlight` acende palavra por palavra |
| 5 | Portfólio | `#portfolio` | 2 telas | Grade de 9 cartões, 3 colunas, com filtros Todos, Uso real e Demonstração |
| 6 | Como funciona | `#processo` | 2 telas | Momento `pinned-chapters`: 3 passos à esquerda e uma moldura à direita que troca de imagem |
| 7 | Chatbot | `#chatbot` | 1 tela | Painel de conversa real à esquerda e uma frase de prova à direita |
| 8 | FAQ | `#faq` | 1 tela | Lista de perguntas e respostas em texto, sem acordeão, para o Google indexar |
| 9 | Contato | `#contato` | 1 tela | WhatsApp, e-mail e Workana quando existir |
| 10 | Rodapé | — | fechamento | Nome, ano, contatos e créditos de imagens |

**Onde os momentos entram:** `pinned-chapters` na seção "Como funciona", porque os três passos mudam a moldura de imagem; `word-highlight` no statement de SEO, porque a frase grande é o argumento de venda.

---

## 6. Movimento

- Entrada do hero uma única vez ao carregar (`data-enter`).
- Cartão de projeto: sobe 2 px no hover; a captura cresce 1.02 dentro da moldura.
- Botões: passo no hover, afundam no clique, foco visível com anel de 3 px.
- Dois momentos descritos acima, cada um dentro da própria seção.
- Nada aparece por rolagem fora dos momentos; nada inclina; sem carrossel.

---

## 7. Conteúdo e voz

Frases curtas, concretas, sem adjetivo de vitrine. Título nomeia a categoria e o comprador. Botão é verbo e objeto ("Ver os projetos", "Falar no WhatsApp"). Um fato duro na primeira tela: 9 projetos publicados, 2 em uso real.

**Proibido inventar:** depoimento, cliente, número de resultado, promessa de primeira posição no Google, preço. O que não existe não aparece.

---

## 8. O que evitar- Template genérico de agência: hero centralizado, três cartões iguais, ícone colorido solto.
- Gradiente, vidro, neon, sombra difusa, canto arredondado em tudo.
- Legenda embaixo de imagem; a imagem fala sozinha.
- Carrossel, aba com tempo, parallax em texto.
- Captura de tela de projeto em miniatura dentro de painel cinza.
- Marca de terceiro usada como cliente inventado.
- Texto de preenchimento e "saiba mais" sem destino.

---

## 9. Pendências de material

- Capturas reais dos 9 projetos (até lá, moldura reservada com texto alternativo).
- Fotografia ou retrato de Natan para a seção de contato, se houver.
- Textos em inglês.
- Número de WhatsApp, e-mail e URL do Workana.
- Imagem de compartilhamento 1200 por 630.

---

Gerado pelo fluxo do AGENTS.md com a tasteskill 2.5 instalada, em 2026-12-14.
