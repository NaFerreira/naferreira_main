# Spec: Estrutura e Navegação

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define a casca do site: cabeçalho com navegação por âncoras, áreas semânticas, rodapé e comportamento responsivo. Ela existe para que todas as outras seções sejam montadas dentro de uma estrutura previsível, acessível por teclado e sem quebra de layout entre 375 px e 1280 px.

---

## 2. Contexto e Motivação

**Problema:** O visitante chega pelo link do Workana no celular e precisa achar portfólio e contato sem rolar a página inteira. Sem estrutura definida, cada seção vira um bloco isolado com navegação inconsistente.

**Evidências:** A jornada da persona tem sete passos; dois deles dependem de navegação direta: ver projetos e iniciar contato. O PRD exige compreensão em segundos na primeira dobra.

**Por que agora:** A estrutura é pré-requisito das outras sete specs. Alterar âncoras depois obriga a revisar links, testes e o seletor de idioma.

---

## 3. Goals (Objetivos)

- G-01: O visitante alcança portfólio, chatbot e contato em um clique a partir do cabeçalho.
- G-02: O layout funciona em 375 px, 768 px e 1280 px sem rolagem horizontal.
- G-03: O visitante navega a página inteira apenas com Tab, Enter e Espaço.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Erros de acessibilidade no eixo WCAG | sem medição | 0 | entrega |
| Pontuação de acessibilidade no Lighthouse | sem medição | ≥ 95 | entrega |
| Ocorrências de rolagem horizontal em 375 px | sem medição | 0 | entrega |

---

## 4. Non-Goals

- NG-01: Sem menu com subníveis ou megamenu; a navegação é uma lista plana de cinco âncoras.
- NG-02: Sem tema escuro nesta versão; a paleta é única.
- NG-03: Sem barra de busca interna.
- NG-04: Sem transição animada entre páginas; só rolagem suave quando o sistema operacional permite.

---

## 5. Usuários e Personas

**Usuário primário:** Pequena empreendedora local, no celular, entre um atendimento e outro, com pouca tolerância a menus confusos.

**Usuário secundário:** Natan, que mantém o conteúdo direto no código e precisa de âncoras estáveis.

**Jornada atual:** Recebe o link, abre, rola a página inteira para descobrir o que existe.

**Jornada futura:** Recebe o link, abre e usa o cabeçalho para pular direto a portfólio ou contato.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve exibir um cabeçalho com o nome do profissional e cinco âncoras: Início, Serviços, Portfólio, Chatbot e Contato. | Must | Em 1280 px, as cinco âncoras aparecem na primeira dobra e cada uma rola para a seção correspondente. |
| RF-02 | O sistema deve manter o cabeçalho visível durante a rolagem a partir de 768 px. | Should | Ao rolar 600 px, o cabeçalho permanece no topo sem cobrir o título da seção. |
| RF-03 | O usuário deve poder abrir e fechar o menu mobile por um botão com `aria-expanded` e `aria-controls`. | Must | Em 375 px, o botão alterna o menu e o atributo muda de `false` para `true` e de volta. |
| RF-04 | O sistema deve oferecer um atalho "Pular para o conteúdo" como primeiro elemento focável. | Must | O primeiro Tab exibe o atalho e Enter move o foco para o início da área principal. |
| RF-05 | O sistema deve usar uma única área `main` e envolver cada seção em `section` com título próprio. | Must | O HTML publicado contém exatamente um elemento `main` e cada seção tem `h2`. |
| RF-06 | O sistema deve exibir um rodapé com nome, ano corrente e links de contato. | Should | O rodapé aparece em todas as páginas e o ano é gerado em tempo de build. |
| RF-07 | O sistema deve respeitar `prefers-reduced-motion` e desativar a rolagem suave nesse cenário. | Should | Com a preferência ativa, o clique na âncora salta sem animação. |

### 6.2 Fluxo Principal

1. O usuário abre a página no celular por um link do Workana.
2. O sistema exibe o cabeçalho com o nome e o botão de menu.
3. O usuário toca no botão de menu.
4. O sistema abre a lista de âncoras e anuncia o estado expandido.
5. O usuário toca em Portfólio.
6. O sistema fecha o menu e rola até a seção de portfólio.
7. Resultado: o visitante vê os projetos sem percorrer o restante da página.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, menu fechado por teclado:**
1. O usuário abre o menu com Enter.
2. O sistema posiciona o foco na primeira âncora.
3. O usuário pressiona Escape.
4. O sistema fecha o menu e devolve o foco ao botão que o abriu.

**Fluxo Alternativo B, preferência por menos movimento:**
1. O sistema detecta `prefers-reduced-motion`.
2. O usuário clica em uma âncora.
3. O sistema salta para a seção sem animação.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Maior renderização de conteúdo | < 2500 ms em 4G | Medido no Lighthouse mobile |
| RNF-02 | Deslocamento de layout acumulado | < 0.1 | Reserva de espaço para imagens e fontes |
| RNF-03 | Contraste de texto | ≥ 4.5:1 | WCAG 2.1 AA |
| RNF-04 | Compatibilidade | 2 versões recentes | Chrome, Firefox, Safari e Edge |
| RNF-05 | JavaScript da casca | < 20 KB comprimido | Só o necessário para o menu |

---

## 8. Design e Interface

**Componentes afetados:** cabeçalho, menu mobile, atalho de conteúdo, área principal, rodapé.

**Comportamento esperado:** O cabeçalho mostra o nome à esquerda e a navegação à direita em telas a partir de 768 px. Abaixo disso, a navegação vira um botão que abre uma lista vertical sobre o conteúdo.

**Estados da UI:**
- Estado vazio: não se aplica; a casca sempre tem conteúdo.
- Estado de carregamento: a casca renderiza sem esqueleto de carregamento.
- Estado de erro: página 404 com link para o início.
- Estado de sucesso: seção ativa destacada no menu enquanto o visitante rola.

---

## 9. Modelo de Dados

Não se aplica. A casca não persiste dados; o único estado guardado é a seção ativa, calculado em tempo de execução.

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| Astro 7 | Obrigatória | O build falha com erro explícito e nada é publicado |
| Tailwind CSS 4 via `@tailwindcss/vite` | Obrigatória | O layout perde estilos e o build é bloqueado |
| GitHub Pages | Obrigatória | O site fica indisponível até o próximo deploy |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | JavaScript desativado no navegador | As âncoras nativas continuam funcionando; o menu mobile fica sempre visível em lista vertical |
| EC-02 | Menu aberto e tela redimensionada para 1280 px | O sistema fecha o menu e exibe a navegação horizontal sem estado preso |
| EC-03 | Preferência de movimento reduzido ativa | O sistema desativa a rolagem suave e salta para a seção |
| EC-04 | URL inexistente | O sistema serve a página 404 com link para o início |
| EC-05 | Fonte web indisponível | O sistema exibe a fonte de sistema após o timeout de 3 s, sem deslocamento de layout |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica; a página é pública.
- **Autorização:** não se aplica.
- **Dados sensíveis:** a casca não coleta dados pessoais.
- **Auditoria:** não se aplica.

---

## 13. Plano de Rollout

- **Estratégia:** publicação direta no GitHub Pages a cada push na branch principal.
- **Rollback:** reverter o commit e repetir o deploy; o build estático é reprodutível.
- **Monitoramento pós-deploy:** conferir 404s, erros de console e a pontuação do Lighthouse nas primeiras 24 h.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | O cabeçalho deve ficar fixo também no celular? | Baixo | Natan | antes do código |
| OQ-02 | A seção de serviços usa numeração visível nos itens? | Baixo | Natan | antes do código |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| Navegação em lista plana | Megamenu com subníveis | Menos cliques e menos estados no menu mobile |
| Página única com âncoras | Rotas separadas por seção | A persona decide dentro de uma visita; âncoras reduzem atrito |
| Sem tema escuro | Alternância de tema | Diminui o escopo inicial e o custo de teste |

---

Gerado por reversa-spec-sdd em 2026-12-14
