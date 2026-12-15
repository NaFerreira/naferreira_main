# Spec: Portfólio de Projetos

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define a vitrine de projetos: nove cartões ordenados do mais novo para o mais antigo, separados entre projetos em uso real e demonstrações, cada um com imagem, descrição, tecnologias, ano e link para o site publicado. Ela existe porque ver o trabalho pronto é o que converte o visitante em orçamento.

---

## 2. Contexto e Motivação

**Problema:** O visitante que pede referência recebe links soltos e não consegue comparar qualidade, época e tipo de projeto.

**Evidências:** O terceiro passo da jornada da persona é ver exemplos parecidos com o negócio dela. A métrica central do PRD depende de o visitante confiar no trabalho mostrado.

**Por que agora:** Os nove projetos e os links já existem; a página precisa apresentá-los com critério, do mais recente ao primeiro projeto feito à mão em HTML5 e CSS.

---

## 3. Goals (Objetivos)

- G-01: O visitante distingue projetos em uso real de demonstrações sem precisar perguntar.
- G-02: O visitante abre o site publicado de qualquer projeto em um clique.
- G-03: O visitante percebe a evolução técnica entre o projeto mais recente e os primeiros.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Projetos publicados na vitrine | 0 | 9 | entrega |
| Projetos em uso real destacados | 0 | 2 | entrega |
| Cliques em projetos por visita | sem medição | ≥ 40% | 3 meses |
| Links de projeto quebrados | sem medição | 0 | entrega |

---

## 4. Non-Goals

- NG-01: Sem página interna por projeto; o cartão leva ao site publicado.
- NG-02: Sem carrossel automático ou animação de rolagem infinita.
- NG-03: Sem depoimento de cliente em cartão de projeto.
- NG-04: Sem contador inventado de visitas ou curtidas.
- NG-05: Sem imagem gerada por IA representando o projeto; a imagem é captura real ou moldura reservada.

---

## 5. Usuários e Personas

**Usuário primário:** Pequena empreendedora local que procura um projeto parecido com o negócio dela.

**Usuário secundário:** Natan, que adiciona projetos novos sem reescrever a página.

**Jornada atual:** Recebe links soltos no chat do Workana e abre um por um sem contexto.

**Jornada futura:** Percorre os cartões, filtra por uso real e abre dois ou três projetos parecidos.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve exibir os nove projetos em grade, do mais novo para o mais antigo. | Must | O primeiro cartão é o projeto mais recente e o último é o Moda Ora. |
| RF-02 | O usuário deve poder filtrar por Todos, Uso real e Demonstração. | Must | O filtro reduz a grade sem recarregar a página e informa a quantidade visível. |
| RF-03 | O sistema deve exibir em cada cartão nome, imagem, descrição, tecnologias, ano e link. | Must | Os seis dados aparecem em 100% dos cartões com imagem ou moldura reservada. |
| RF-04 | O sistema deve marcar visualmente a categoria de cada cartão. | Must | Cartão de uso real tem etiqueta "Em uso real" e demonstração tem etiqueta "Demonstração". |
| RF-05 | O sistema deve abrir o link do projeto em nova aba com `rel="noopener noreferrer"`. | Must | A inspeção do HTML mostra os atributos em 100% dos links de projeto. |
| RF-06 | O sistema deve exibir moldura reservada com texto alternativo quando a imagem do projeto não existir. | Must | Nove cartões exibem imagem ou moldura sem quebrar o layout. |
| RF-07 | O sistema deve ocultar o filtro quando a categoria não tiver projeto. | Should | Com a categoria vazia, o botão de filtro não é renderizado. |
| RF-08 | O sistema deve creditar o layout original de cursos e projetos de terceiros no próprio cartão. | Must | O cartão do Aprenser exibe o crédito ao autor original do layout. |
| RF-09 | O sistema deve carregar as imagens dos cartões abaixo da primeira dobra sob demanda. | Should | O carregamento inicial não baixa as imagens dos nove cartões. |
| RF-10 | O sistema deve manter a ordem cronológica explicada por uma nota curta de época. | Should | Uma frase indica que os projetos mais antigos foram feitos à mão em HTML5 e CSS. |

### 6.2 Fluxo Principal

1. O usuário rola até a seção de portfólio.
2. O sistema exibe os cartões do projeto mais novo para o mais antigo.
3. O usuário lê as etiquetas e reconhece os dois projetos em uso real.
4. O usuário clica no filtro de demonstração.
5. O sistema atualiza a grade e informa quantos projetos estão visíveis.
6. O usuário clica em um cartão.
7. Resultado: o site publicado abre em nova aba com o trabalho completo.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, cartão sem imagem:**
1. O sistema não encontra a captura do projeto.
2. O sistema exibe moldura com o nome e texto alternativo.
3. A grade mantém a mesma proporção dos outros cartões.

**Fluxo Alternativo B, visitante que quer só projetos reais:**
1. O usuário clica no filtro de uso real.
2. O sistema exibe os dois projetos publicados para clientes.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Imagens de cartão | < 150 KB por imagem | Formato AVIF ou WebP |
| RNF-02 | Proporção da imagem do cartão | 4 por 3 | Evita deslocamento de layout |
| RNF-03 | Deslocamento de layout acumulado | < 0.1 | Largura e altura declaradas |
| RNF-04 | Filtro por teclado | 100% dos controles | Navegação com setas e rótulo acessível |
| RNF-05 | Grade responsiva | 3 colunas em 1280 px, 2 em 768 px, 1 em 375 px | Sem rolagem horizontal |

---

## 8. Design e Interface

**Componentes afetados:** seção de portfólio, filtros de categoria, cartão de projeto, moldura reservada de imagem.

**Comportamento esperado:** Cada cartão é uma superfície clicável com imagem no topo, nome, etiqueta de categoria, descrição de até 160 caracteres, tecnologias em linha e o ano. O foco do teclado envolve o cartão inteiro.

**Estados da UI:**
- Estado vazio: categoria filtrada sem projeto exibe mensagem e o filtro fica oculto.
- Estado de carregamento: moldura cinza com a proporção da imagem.
- Estado de erro: imagem quebrada exibe o texto alternativo sobre a moldura.
- Estado de sucesso: cartão com foco visível e link ativo.

---

## 9. Modelo de Dados

```
Projeto {
  identificador: texto      // nome curto em minúsculas
  nome: texto               // nome exibido
  cliente: texto opcional   // nome do cliente quando houver
  categoria: "real" | "demonstracao"
  ano: inteiro opcional     // omitido quando não informado
  descricao: texto          // até 160 caracteres
  tecnologias: lista        // ex. HTML5, CSS3, Astro, Tailwind
  imagem: arquivo opcional  // captura do projeto
  texto_alternativo: texto  // descrição da imagem
  link: endereço            // site publicado
  credito: texto opcional   // autoria de layout de terceiros
}
```

Os dados ficam em arquivo de conteúdo versionado no projeto, sem banco.

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| Sites publicados no GitHub Pages | Obrigatória | O cartão do projeto sem resposta é sinalizado no teste de links |
| Domínio `ramoscountry.com.br` | Obrigatória | O teste de link falha e o cartão precisa de correção |
| Capturas dos projetos | Opcional | O cartão exibe moldura reservada |
| Dicionário de idioma | Obrigatória | A descrição cai para o português |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | Projeto sem imagem | O sistema exibe moldura reservada com texto alternativo |
| EC-02 | Categoria sem projeto | O sistema oculta o filtro e não quebra a grade |
| EC-03 | Projeto sem ano | O sistema omite o ano sem deixar espaço vazio |
| EC-04 | Link do projeto indisponível | O teste de links falha antes do deploy e o cartão é corrigido |
| EC-05 | Texto alternativo ausente no conteúdo | O build falha e nomeia o projeto |
| EC-06 | Filtro escolhido sem resultado | O sistema exibe mensagem e oferece o filtro Todos |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica.
- **Autorização:** não se aplica.
- **Dados sensíveis:** aparecem apenas nomes de clientes já publicados nos próprios sites.
- **Auditoria:** não se aplica.

---

## 13. Plano de Rollout

- **Estratégia:** publicar com os nove cartões e moldura reservada até as capturas chegarem.
- **Rollback:** reverter o commit da seção; o restante da página continua funcionando.
- **Monitoramento pós-deploy:** rodar o teste de links nos nove endereços após cada publicação.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | Qual ano de cada projeto entra no cartão? | Médio | Natan | antes do código |
| OQ-02 | Quais capturas serão usadas para os nove projetos? | Médio | Natan | antes do código |
| OQ-03 | Ser Digital e AngelsHostels precisam de descrição mais específica? | Baixo | Natan | antes do código |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| Grade de três colunas no desktop | Duas colunas | Nove cartões cabem em três linhas e a seção fica curta |
| Filtro por categoria na própria seção | Páginas separadas | Mantém a navegação de página única |
| Só o ano na linha do tempo | Marcar com e sem OpenCode | Evita expor método de trabalho e mantém a leitura simples |
| Moldura reservada até as capturas | Ocultar projetos sem imagem | Os nove projetos ficam visíveis desde a primeira publicação |

---

Gerado por reversa-spec-sdd em 2026-12-14
