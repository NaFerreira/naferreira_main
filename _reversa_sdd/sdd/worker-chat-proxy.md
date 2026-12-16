# Spec: Worker Chat Proxy

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define o Cloudflare Worker que recebe as perguntas do chatbot e chama a API do Gemini sem expor a chave no navegador. Ele existe porque o site é hospedado no GitHub Pages, que só entrega arquivos estáticos, e uma chave no front-end poderia ser copiada por qualquer visitante.

---

## 2. Contexto e Motivação

**Problema:** O GitHub Pages não executa código no servidor. Sem um intermediário, a chave da API ficaria no JavaScript enviado ao navegador.

**Evidências:** O PRD registra como risco a exposição da chave e a regra do projeto proíbe segredo no código. O visitante precisa receber resposta em até 8 s.

**Por que agora:** O chatbot da página depende deste contrato de API; sem ele a interface não tem para onde enviar a pergunta.

---

## 3. Goals (Objetivos)

- G-01: O worker responde perguntas do chatbot sem expor a chave em nenhuma resposta pública.
- G-02: O worker recusa chamadas de origens não autorizadas e acima do limite.
- G-03: O worker responde no idioma pedido e orienta o visitante quando não souber a resposta.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Tempo de resposta no percentil 95 | sem medição | < 4000 ms | entrega |
| Requisições com erro | sem medição | < 1% | 3 meses |
| Chaves secretas no repositório | 0 | 0 | entrega |
| Custo mensal dentro do plano gratuito | R$ 0 | R$ 0 | 3 meses |

---

## 4. Non-Goals

- NG-01: Sem autenticação de usuário; o chatbot é aberto ao público.
- NG-02: Sem memória de conversa entre requisições; cada chamada é independente.
- NG-03: Sem resposta em fluxo contínuo nesta versão; a resposta chega completa.
- NG-04: Sem banco de dados de mensagens.
- NG-05: Sem integração com outros provedores de IA.

---

## 5. Usuários e Personas

**Usuário primário:** O painel de chatbot da página, que chama o worker em nome do visitante.

**Usuário secundário:** Natan, que mantém a chave e acompanha o consumo da cota.

**Jornada atual:** Não existe caminho; a pergunta do visitante não têm destino seguro.

**Jornada futura:** O painel envia a pergunta, o worker valida, consulta o Gemini e devolve a resposta em texto.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve aceitar `POST` no caminho `/chat` com corpo JSON contendo `message` e `lang`. | Must | Uma chamada válida responde 200 com JSON `{reply, lang}`. |
| RF-02 | O sistema deve ler a chave da API de variável secreta do ambiente e nunca devolvê-la em resposta ou log. | Must | Inspeção do corpo e dos logs não encontra a chave. |
| RF-03 | O sistema deve aceitar apenas a origem do site publicado, configurada por variável de ambiente. | Must | Chamada de origem diferente recebe resposta sem cabeçalho de permissão. |
| RF-04 | O sistema deve recusar mensagens com mais de 600 caracteres. | Must | Mensagem de 601 caracteres recebe status 413 com código de erro claro. |
| RF-05 | O sistema deve limitar a 10 requisições por minuto por endereço de origem da chamada. | Must | A décima primeira chamada no mesmo minuto recebe status 429 com `Retry-After`. |
| RF-06 | O sistema deve instruir o modelo a responder no idioma recebido e a admitir quando não souber. | Must | Pergunta em inglês gera resposta em inglês; pergunta fora do FAQ gera mensagem de aperfeiçoamento com convite ao WhatsApp. |
| RF-07 | O sistema deve proibir o modelo de informar preços e de prometer posição no Google. | Must | Pergunta sobre preço recebe resposta que remete à conversa no Workana. |
| RF-08 | O sistema deve devolver status 502 e mensagem genérica quando o Gemini falhar ou exceder 12 s. | Must | Simulação de falha externa retorna 502 em até 13 s. |
| RF-09 | O sistema deve responder à verificação de origem prévia com os métodos e cabeçalhos permitidos. | Must | Requisição `OPTIONS` responde 204 com `Access-Control-Allow-Origin` correto. |

### 6.2 Fluxo Principal

1. O painel envia `POST /chat` com a pergunta e o idioma.
2. O worker valida a origem, o tamanho e o limite de requisições.
3. O worker monta o prompt com o FAQ e as regras de idioma.
4. O worker chama a API do Gemini com a chave secreta.
5. O worker recebe o texto e devolve `{reply, lang}` com status 200.
6. O painel exibe a resposta ao visitante.
7. Resultado: o visitante recebe a resposta sem que a chave saia do servidor.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, limite excedido:**
1. O worker verifica o contador por origem.
2. O contador passa de 10 no minuto.
3. O worker responde 429 com `Retry-After` de 60 s.
4. O painel mostra aviso e oferece o WhatsApp.

**Fluxo Alternativo B, origem não autorizada:**
1. A chamada chega de domínio diferente.
2. O worker responde sem cabeçalho de permissão de origem.
3. O navegador bloqueia a leitura da resposta.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Tempo de resposta percentil 95 | < 4000 ms | Inclui a chamada ao Gemini |
| RNF-02 | Limite de execução do worker | 15 s | Tempo máximo da plataforma |
| RNF-03 | Tamanho máximo do corpo | 4 KB | Rejeitar acima disso |
| RNF-04 | Disponibilidade | ≥ 99% | Medida pelo painel do Cloudflare |
| RNF-05 | Registro de log | data, idioma, status | Sem conteúdo da pergunta |

---

## 8. Design e Interface

**Componentes afetados:** endpoint `POST /chat`, namespace de contadores no armazenamento de chave-valor, variáveis de ambiente.

**Comportamento esperado:** Interface sem tela. O contrato é JSON de entrada e saída, com códigos de status previsíveis.

**Estados da UI:**
- Estado vazio: mensagem vazia recebe 400.
- Estado de carregamento: não se aplica ao worker.
- Estado de erro: 400, 413, 429, 502 ou 504 com campo `error` legível.
- Estado de sucesso: 200 com `reply` e `lang`.

---

## 9. Modelo de Dados

```
Requisicao {
  message: texto    // 1 a 600 caracteres
  lang: texto       // "pt-BR" ou "en"
}

Resposta {
  reply: texto      // resposta do modelo
  lang: texto       // idioma usado
}

Contador {
  origem: texto     // identificação do chamador
  janela_minuto: texto  // minuto corrente
  total: inteiro    // requisições na janela
}
```

O contador expira em 60 s e não identifica pessoa.

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| API do Google Gemini | Obrigatória | O worker responde 502 e o painel mostra indisponibilidade |
| Cloudflare Workers | Obrigatória | O chatbot fica sem backend e o painel fica oculto |
| Rate Limiting binding do Cloudflare | Obrigatória | O limite por origem fica inativo e o worker precisa recusar chamadas |

> **Decisão (16/12/2026):** trocado o KV pelo binding nativo de Rate Limiting do Worker. O KV gratuito limita a 1.000 escritas por dia (uma por pergunta), enquanto o binding aplica 10 requisições/60 s por IP sem quota, sem namespace e sem custo. O worker usa `env.CHAT_RATE_LIMITER.limit({ key })` com a chave `CF-Connecting-IP`; o limite é aproximado e vale por localização da Cloudflare, o que é suficiente contra uso repetido.

> **Decisão (16/12/2026):** adicionadas duas rotas/etapas no mesmo Worker:
> - `GET /geo` devolve `{ country }` com base em `request.cf.country` (ISO 3166-1 alfa-2), CORS restrito às origens liberadas. User-agents de bots/crawlers e países desconhecidos (`XX`, `T1`) recebem `{ country: null }` para evitar redirecionar indexadores. O cliente (script no `<head>`) redireciona BR/PT para `/` e o resto para `/en/`, salvo quando há escolha manual da bandeira (`localStorage.naferreira-lang`); a checagem é feita uma vez por sessão de aba (`sessionStorage.naferreira-geo`).
> - Antes do Gemini, `matchFaq(message, lang)` compara a pergunta normalizada (minúsculas, sem acento/pontuação) com radicais/palavras-chave de cada item do FAQ. Se bater, responde com o texto fixo do FAQ (`source: 'faq'`), sem chamar o Gemini; a resposta continua sujeita ao limite de 10 req/min. Perguntas sem correspondência seguem para o Gemini.

> **Decisão (16/12/2026):** a Interactions API do Gemini não usa cabeçalho `Api-Revision` (a doc oficial não o lista; na prática ele travava a chamada). O Worker envia `store: false` e timeout de 20 s. Quando o Gemini responde 429 (cota diária do plano grátis: 20 req/dia no `gemini-4-hydrogen`), o Worker devolve 200 com a mensagem de fallback + WhatsApp em vez de erro.
| Conteúdo do FAQ | Obrigatória | O modelo responde sem a base combinada e aumenta o transbordo |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | Corpo JSON inválido | O worker responde 400 com mensagem de corpo inválido |
| EC-02 | Idioma fora da lista | O worker assume português e registra o valor recebido |
| EC-03 | Gemini indisponível | O worker responde 502 em até 13 s com mensagem genérica |
| EC-04 | Limite de requisições atingido | O worker responde 429 com `Retry-After` de 60 s |
| EC-05 | Chave ausente no ambiente | O worker responde 502 e registra falha de configuração sem expor detalhe |
| EC-06 | Resposta do modelo vazia | O worker substitui pela mensagem de aperfeiçoamento com convite ao WhatsApp |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica.
- **Autorização:** origem permitida por lista configurada no ambiente.
- **Dados sensíveis:** a chave da API fica em variável secreta; mensagens não são gravadas.
- **Auditoria:** log com data, idioma e status, sem texto da pergunta e sem endereço de rede completo.

---

## 13. Plano de Rollout

- **Estratégia:** publicar o worker antes do painel; testar com origem de homologação e depois liberar a origem de produção.
- **Rollback:** manter a versão anterior publicada no Cloudflare e alternar em um clique.
- **Monitoramento pós-deploy:** acompanhar 502, 429 e tempo de resposta nas primeiras 48 h.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | Qual modelo do Gemini será usado como padrão? | Médio | Natan | antes do código |
| OQ-02 | O limite por origem deve considerar apenas endereço de rede ou também um identificador de sessão? | Médio | Natan | antes do código |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| Worker como intermediário | Chave no front-end | Mantém o segredo fora do navegador |
| Limite por minuto por origem | Sem limite | Protege a cota gratuita contra uso repetido |
| Resposta completa | Resposta em fluxo contínuo | Menos estados na interface nesta versão |

---

Gerado por reversa-spec-sdd em 2026-12-14
