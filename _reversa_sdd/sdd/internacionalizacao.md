# Spec: Internacionalização

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define o funcionamento dos dois idiomas do site, português e inglês: URLs separadas, seletor no cabeçalho, persistência da preferência e anotações de idioma para o Google. Ela existe para que a versão em inglês seja indexável de forma independente e para que a troca de idioma preserve a posição do visitante na página.

---

## 2. Contexto e Motivação

**Problema:** Um site com dois idiomas trocados por JavaScript, sem URL própria, entrega apenas uma versão ao Google. O visitante que fala inglês também perde a posição na página ao trocar de idioma.

**Evidências:** A troca de idioma é o quarto passo da jornada da persona, antes da dúvida no chatbot e do contato. O PRD exige conteúdo traduzido incluindo o FAQ.

**Por que agora:** A estratégia de URL afeta cabeçalho, sitemap, SEO e o worker do chatbot; decidir depois obriga a refazer quatro specs.

---

## 3. Goals (Objetivos)

- G-01: Cada idioma tem URL própria e é indexado de forma independente.
- G-02: A troca de idioma mantém o visitante na mesma seção.
- G-03: A preferência de idioma persiste entre visitas sem redirecionamento forçado.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Textos sem tradução no build | sem medição | 0 | entrega |
| URLs no sitemap | 0 | ≥ 2 | entrega |
| Erros de hreflang na validação | sem medição | 0 | entrega |

---

## 4. Non-Goals

- NG-01: Sem terceiro idioma; apenas português e inglês.
- NG-02: Sem tradução automática em tempo de execução; o texto é escrito e revisado.
- NG-03: Sem detecção por geolocalização ou por idioma do navegador para redirecionar o visitante.
- NG-04: Sem painel de tradução; o conteúdo vive no código.

---

## 5. Usuários e Personas

**Usuário primário:** Cliente do Workana que lê em inglês e não fala português.

**Usuário secundário:** Natan, que escreve o conteúdo nos dois idiomas e precisa saber o que ficou sem tradução.

**Jornada atual:** O visitante que não fala português abandona a página, porque só existe a versão em português.

**Jornada futura:** O visitante troca para inglês no cabeçalho, continua na mesma seção e lê todo o conteúdo traduzido.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve servir o português em `/` e o inglês em `/en/`, com o mesmo conjunto de seções. | Must | As duas URLs respondem 200 e exibem as cinco seções na mesma ordem. |
| RF-02 | O usuário deve poder trocar de idioma pelo seletor do cabeçalho, mantendo a seção atual. | Must | Sair de `/` ancorado em portfólio leva a `/en/` ancorado no mesmo portfólio. |
| RF-03 | O sistema deve exibir o atributo `lang` correto no elemento raiz de cada versão. | Must | A versão em português declara `pt-BR` e a versão em inglês declara `en`. |
| RF-04 | O sistema deve declarar `hreflang` recíproco entre as duas versões e um `x-default` apontando para o português. | Must | O validador encontra três anotações em cada página, sem erro de reciprocidade. |
| RF-05 | O sistema deve guardar a escolha do visitante no armazenamento local do navegador. | Should | Após trocar para inglês e voltar ao site, a escolha continua registrada. |
| RF-06 | O sistema deve oferecer um aviso discreto de idioma na primeira versão quando a preferência registrada for diferente, sem redirecionar automaticamente. | Should | Com preferência em inglês, a versão em português exibe um aviso com link para `/en/` e um botão de dispensar. |
| RF-07 | O sistema deve exibir mensagem no build quando um texto não tiver tradução em inglês. | Must | Um texto removido do dicionário em inglês faz o build falhar com a chave ausente nomeada. |
| RF-08 | O sistema deve incluir as duas URLs no sitemap. | Must | O arquivo `sitemap.xml` publicado contém `/` e `/en/`. |

### 6.2 Fluxo Principal

1. O usuário abre a versão em português pelo link do Workana.
2. O sistema renderiza a página com o atributo de idioma português.
3. O usuário clica no seletor de inglês no cabeçalho.
4. O sistema registra a preferência e navega para `/en/`.
5. O sistema exibe o conteúdo traduzido na mesma seção.
6. Resultado: o visitante continua a leitura no idioma dele.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, preferência salva:**
1. O usuário volta ao site pela raiz.
2. O sistema detecta a preferência em inglês e exibe o aviso de idioma.
3. O usuário clica no aviso e segue para `/en/`.

**Fluxo Alternativo B, armazenamento indisponível:**
1. O navegador bloqueia o armazenamento local.
2. O sistema troca o idioma sem gravar a preferência e mantém a navegação normal.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Redirecionamento entre idiomas | < 300 ms | Navegação interna, sem recarregar recursos já em cache |
| RNF-02 | Cobertura de tradução | 100% das chaves | Verificado no build |
| RNF-03 | Peso do dicionário | < 30 KB por idioma | Texto puro, sem dependências |
| RNF-04 | Acessibilidade do seletor | rótulo acessível e foco visível | WCAG 2.1 AA |

---

## 8. Design e Interface

**Componentes afetados:** seletor de idioma no cabeçalho, aviso de idioma, todas as seções com texto.

**Comportamento esperado:** O seletor mostra a sigla do idioma atual e a do outro idioma, com contraste e área de toque de 44 px. O aviso de idioma aparece abaixo do cabeçalho e desaparece ao ser dispensado.

**Estados da UI:**
- Estado vazio: não se aplica.
- Estado de carregamento: a navegação entre idiomas reutiliza o mesmo layout.
- Estado de erro: se a versão em inglês não existir, o sistema mantém o português e exibe aviso.
- Estado de sucesso: idioma atual indicado no seletor e no atributo da página.

---

## 9. Modelo de Dados

**Preferência de idioma no navegador:**

```
preferencia_idioma: texto   // "pt-BR" ou "en", gravado no armazenamento local
aviso_dispensado: booleano   // controla o aviso de idioma
```

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| Roteamento de idioma do Astro 7 | Obrigatória | As duas URLs não são geradas e o build é bloqueado |
| Armazenamento local do navegador | Opcional | A preferência não persiste e a troca continua funcionando |
| Sitemap e SEO on-page | Obrigatória | A versão em inglês não é anunciada ao Google |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | Armazenamento local bloqueado | O sistema troca de idioma na sessão e não grava preferência |
| EC-02 | Link direto para `/en/` com preferência em português | O sistema respeita a URL e não redireciona |
| EC-03 | Chave de tradução ausente no inglês | O build falha nomeando a chave e a página não é publicada |
| EC-04 | Âncora inexistente na outra versão | O sistema leva ao topo da versão traduzida |
| EC-05 | Falha ao carregar a versão traduzida | O sistema permanece na versão atual e exibe aviso de erro |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica.
- **Autorização:** não se aplica.
- **Dados sensíveis:** guarda apenas a preferência de idioma, sem dado pessoal.
- **Auditoria:** não se aplica.

---

## 13. Plano de Rollout

- **Estratégia:** as duas versões entram na primeira publicação.
- **Rollback:** reverter a rota em inglês e remover o seletor do cabeçalho.
- **Monitoramento pós-deploy:** validar `hreflang`, sitemap e indexação das duas URLs.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | O aviso de idioma deve aparecer também no celular? | Baixo | Natan | antes do código |
| OQ-02 | As âncoras mantêm o mesmo nome em inglês? | Baixo | Natan | antes do código |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| URL própria por idioma | Troca por JavaScript na mesma URL | Só a URL própria permite indexação independente |
| Sem redirecionamento automático | Redirecionar pela preferência | Redirecionamento quebra links compartilhados e confunde o Google |
| Aviso discreto de idioma | Faixa fixa no topo | O aviso pode ser dispensado e não ocupa espaço permanente |

---

Gerado por reversa-spec-sdd em 2026-12-14
