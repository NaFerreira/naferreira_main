# Spec: Hero e Serviços

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define a primeira dobra e a seção de serviços: proposta de valor clara, quatro serviços oferecidos e as duas chamadas para ação principais. Ela existe para que o visitante entenda em segundos o que é oferecido, sem preços, e siga para o portfólio ou para o contato.

---

## 2. Contexto e Motivação

**Problema:** O visitante do Workana compara propostas em poucos minutos. Sem uma frase de abertura objetiva, ele não sabe se o profissional faz o tipo de site que ele procura e abandona a página.

**Evidências:** A persona precisa entender o serviço antes de ver projetos. O PRD define a página como vitrine que vende capacidade técnica, incluindo SEO.

**Por que agora:** A primeira dobra determina se o restante da página é lido. Ela depende da estrutura de seções já definida.

---

## 3. Goals (Objetivos)

- G-01: O visitante identifica o tipo de serviço oferecido sem rolar a página.
- G-02: O visitante encontra quatro serviços descritos, sem qualquer valor em reais.
- G-03: O visitante chega ao portfólio ou ao contato em um clique.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Cliques em chamada para ação por visita | sem medição | ≥ 25% | 3 meses |
| Rolagem até a seção de portfólio | sem medição | ≥ 60% das visitas | 3 meses |
| Menções a preço na página | 0 | 0 | entrega |

---

## 4. Non-Goals

- NG-01: Sem tabela de preços, faixa de valor ou estimativa; o cliente define a faixa no Workana.
- NG-02: Sem depoimentos de clientes nesta versão.
- NG-03: Sem contador de projetos ou números de resultados não verificados.
- NG-04: Sem vídeo de apresentação na primeira dobra.

---

## 5. Usuários e Personas

**Usuário primário:** Pequena empreendedora local que quer divulgar o negócio ou automatizar o contato com clientes.

**Usuário secundário:** Cliente do Workana que compara propostas e procura prova de competência técnica.

**Jornada atual:** Lê a descrição do perfil no Workana e tenta imaginar o resultado.

**Jornada futura:** Abre a página e reconhece o serviço que precisa na primeira dobra.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve exibir um título com a proposta de valor e um subtítulo de uma frase com o público atendido. | Must | Em 375 px, o título e o subtítulo aparecem acima da dobra sem truncamento. |
| RF-02 | O sistema deve exibir quatro cartões de serviço: site vitrine, agendamento automático, chatbot de atendimento e SEO técnico on-page. | Must | Os quatro cartões aparecem em grade de uma coluna no celular e de quatro colunas em 1280 px. |
| RF-03 | O sistema deve exibir duas chamadas para ação: ver projetos e falar no WhatsApp. | Must | Cada chamada leva à seção de portfólio e ao link `wa.me` em um clique. |
| RF-04 | O sistema deve descrever o serviço de chatbot como demonstração real, com link para o chatbot da própria página. | Should | O cartão de chatbot tem link para a seção do chatbot e funciona por teclado. |
| RF-05 | O sistema deve apresentar SEO técnico on-page como serviço oferecido, com uma frase que diga que o site é construído para ranquear no Google. | Must | A frase aparece na seção de serviços nos dois idiomas. |
| RF-06 | O sistema deve manter a seção sem valores monetários e sem promessa de posição no Google. | Must | Revisão de texto encontra 0 valores em reais e 0 promessas de primeira posição. |
| RF-07 | O sistema deve usar marcadores semânticos de lista para os serviços. | Should | O HTML da seção contém uma lista com quatro itens. |

### 6.2 Fluxo Principal

1. O usuário abre a página pelo link do Workana.
2. O sistema exibe o título, o subtítulo e as duas chamadas para ação.
3. O usuário lê os quatro serviços.
4. O sistema destaca o cartão sob o ponteiro ou sob o foco do teclado.
5. O usuário clica em ver projetos.
6. O sistema rola até a seção de portfólio.
7. Resultado: o visitante sabe o que é oferecido e vê prova de trabalho.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, visitante que já quer contato:**
1. O usuário clica em falar no WhatsApp na primeira dobra.
2. O sistema abre o aplicativo ou a versão web com a mensagem pré-preenchida.

**Fluxo Alternativo B, visitante que fala inglês:**
1. O usuário troca o idioma no cabeçalho.
2. O sistema recarrega a versão em inglês e mantém a primeira dobra equivalente.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Maior renderização de conteúdo | < 2500 ms em 4G | Título e subtítulo entram na primeira renderização |
| RNF-02 | Contraste do texto sobre a imagem de fundo | ≥ 4.5:1 | Medido no texto principal |
| RNF-03 | Peso da primeira dobra | < 200 KB | Sem imagem de fundo com mais de 120 KB |
| RNF-04 | Foco visível | 100% dos elementos interativos | Anel de foco com 3 px |

---

## 8. Design e Interface

**Componentes afetados:** seção de abertura, cartões de serviço, botões de chamada para ação.

**Comportamento esperado:** O título ocupa a maior parte da largura no celular e no máximo 60 caracteres por linha no desktop. As chamadas para ação aparecem lado a lado a partir de 768 px e empilhadas abaixo disso.

**Estados da UI:**
- Estado vazio: não se aplica.
- Estado de carregamento: o texto aparece antes das imagens.
- Estado de erro: se a imagem de fundo falhar, o sistema usa cor sólida com contraste preservado.
- Estado de sucesso: cartão com borda de destaque ao receber foco.

---

## 9. Modelo de Dados

Não se aplica. Os quatro serviços são conteúdo estático definido no código e traduzido nos dois idiomas.

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| Seção de portfólio | Obrigatória | A chamada para ação principal fica sem destino |
| Link `wa.me` | Obrigatória | O botão de WhatsApp exibe estado desativado com texto alternativo |
| Dicionário de idioma | Obrigatória | A seção cai para o português como idioma padrão |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | Imagem de fundo não carrega | O sistema mantém cor sólida e o contraste de 4.5:1 |
| EC-02 | Número de WhatsApp ausente na configuração | O sistema oculta o botão de WhatsApp e mantém o botão de projetos |
| EC-03 | Título traduzido maior que o original | O sistema quebra linha sem cortar o texto nem gerar rolagem horizontal |
| EC-04 | Fonte web com timeout | O sistema exibe a fonte de sistema sem deslocamento de layout |
| EC-05 | Idioma sem tradução do serviço | O sistema exibe o texto em português e registra pendência no build |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica.
- **Autorização:** não se aplica.
- **Dados sensíveis:** nenhum dado é coletado na seção.
- **Auditoria:** não se aplica.

---

## 13. Plano de Rollout

- **Estratégia:** entra junto com a primeira publicação do site.
- **Rollback:** reverter o commit da seção; as âncoras do cabeçalho continuam válidas.
- **Monitoramento pós-deploy:** acompanhar cliques nas duas chamadas e a taxa de rolagem até o portfólio.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | O título deve citar a cidade de atuação para SEO local? | Médio | Natan | antes do código |
| OQ-02 | Quantos caracteres o subtítulo deve ter no máximo? | Baixo | Natan | antes do código |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| Sem preços na página | Faixa de valor por serviço | O cliente define a faixa no Workana e valores fixos reduzem negociação |
| Quatro serviços | Lista longa de especialidades | Quatro itens cobrem os pedidos da persona sem diluir a mensagem |
| SEO como serviço | SEO apenas como prática interna | A persona contrata quem entrega ranqueamento, não quem só menciona |

---

Gerado por reversa-spec-sdd em 2026-12-14
