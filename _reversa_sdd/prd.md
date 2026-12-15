# PRD: naferreira_main

> Selo 🟡 PLANEJADO. Documento gerado a partir de ideation + personas.

**Versão:** 1.0
**Data:** 2026-12-14
**Autor:** reversa-drafter
**Status:** rascunho

---

## 1. Problema

🟡 Natan, desenvolvedor web em início de carreira, precisa de uma vitrine própria para apresentar seus trabalhos a clientes do Workana. Hoje ele não tem nenhuma página para mostrar quando o cliente pede referências, e depende de descrever o trabalho em texto ou mandar links soltos. O problema aparece no momento exato da negociação: o cliente quer ver qualidade antes de fechar orçamento.

### Quem sente
🟡 Natan, ao receber um pedido de referência no Workana. A dor secundária é da persona: a pequena empreendedora que também precisa de uma vitrine própria e não sabe como um site é feito.

---

## 2. Personas-alvo

🟡 Referência completa em [`personas.md`](./personas.md). Resumo:

- **Pequena empreendedora local**: 🟡 profissional autônoma de negócio local que divulga e agenda pelo WhatsApp/Instagram, sem conhecimento técnico. Dor: perde agendamento por demora no atendimento e não tem vitrine profissional.

---

## 3. Métricas de sucesso

🟡 A métrica central depende de alvo numérico que ainda não foi definido.

| Métrica | Unidade | Alvo | Prazo |
|---|---|---|---|
| 🟡 Orçamentos fechados no Workana com origem na vitrine | orçamentos/mês | 🟡 [INDEFINIDO, validar com usuário] | 3 meses |
| 🟡 Visitas únicas na página | visitas/mês | 🟡 [INDEFINIDO, validar com usuário] | 3 meses |
| 🟡 Clientes que chegam ao WhatsApp/contato pela página | cliques/mês | 🟡 [INDEFINIDO, validar com usuário] | 3 meses |

---

## 4. Escopo (in)

- 🟡 Landing-page única, com seções navegáveis por âncora: abertura, serviços, portfólio, sobre, FAQ/chatbot, contato.
- 🟡 Vitrine de projetos dividida em duas categorias explícitas: **em uso real** e **demonstração/figuração**.
- 🟡 Cada projeto com imagem, descrição curta, tecnologias usadas e link externo para o site publicado.
- 🟡 Seletor de idioma PT-BR/EN visível no topo, com a escolha persistida entre visitas.
- 🟡 Conteúdo integralmente traduzido nos dois idiomas, incluindo o FAQ do chatbot.
- 🟡 Chatbot de FAQ que responde dúvidas sobre serviços, prazos e tecnologias, servindo também como demonstração técnica.
- 🟡 Chamada para ação de contato/orçamento por WhatsApp e link do perfil no Workana.
- 🟡 Layout responsivo (mobile-first), acessível por teclado, com foco visível.
- 🟡 SEO básico e Open Graph para compartilhamento do link no chat do Workana.

---

## 5. Não-objetivos (out)

- 🟡 Sem e-commerce, carrinho ou pagamento.
- 🟡 Sem blog ou seção de artigos.
- 🟡 Sem login de cliente ou área restrita.
- 🟡 Sem painel CMS: a edição de conteúdo é feita no código.
- 🟡 Sem idiomas além de PT-BR e EN.

---

## 6. Restrições

| Tipo | Descrição |
|---|---|
| 🟡 Técnica | Stack fixa do projeto: HTML5, CSS3, JavaScript, Tailwind CSS 4, Astro 7 e React 19. Tailwind via `@tailwindcss/vite`. |
| 🟡 Técnica | Hospedagem no GitHub Pages: apenas arquivos estáticos, sem renderização no servidor. A chave de IA não pode ficar no front-end. |
| 🟡 Técnica | GitHub Pages serve o site em subcaminho (`/<repo>/`): a configuração de `base` do Astro precisa refletir isso. |
| 🟡 Prazo | 🟡 [INDEFINIDO, validar com usuário] |
| 🟡 Compliance | 🟡 LGPD: o chatbot e os canais de contato podem receber dados pessoais. Não há previsão de armazenamento, apenas repasse para WhatsApp/Workana. |
| 🟡 Orçamento | 🟡 Zero custo operacional previsto: dependência de planos gratuitos (GitHub Pages, Cloudflare Workers e cota gratuita do Gemini). |

---

## 7. Dependências externas

- 🟡 API do Google Gemini, em cota gratuita, para o chatbot.
- 🟡 Cloudflare Workers (plano gratuito) como proxy que guarda a chave e chama o Gemini.
- 🟡 GitHub Pages para publicação do site estático.
- 🟡 Links e imagens dos projetos já desenvolvidos, fornecidos por Natan.
- 🟡 WhatsApp e perfil do Workana como canais de conversão.

---

## 8. Riscos

| Risco | Impacto | Probabilidade | Mitigação proposta |
|---|---|---|---|
| 🟡 Cota gratuita do Gemini esgotar ou API sair do ar | alto | média | Mensagem de indisponibilidade no chat e respostas de FAQ pré-escritas como reserva |
| 🟡 Worker exposto sem restrição de origem permitir uso indevido | médio | baixa | Restringir CORS ao domínio do Pages, limitar tamanho da entrada e aplicar rate limit |
| 🟡 Conteúdo dos projetos (textos e imagens) não estar pronto | alto | média | Definir o conteúdo mínimo por projeto antes da implementação; usar placeholders identificados |
| 🟡 Conteúdo em dois idiomas dobrar o esforço de escrita | médio | alta | Escrever o conteúdo em PT-BR e traduzir para EN no mesmo passo, com revisão final |
| 🟡 Chave de IA vazar para o repositório público | alto | baixa | Chave apenas em variável secreta do Worker; revisão do build antes do primeiro deploy |
| 🟡 Restrições de página estática limitarem o chatbot | médio | média | Arquitetura de proxy definida antes de codar; fallback estático documentado |

---

## 9. Critérios de aceite (alto nível)

- 🟡 **Dado** que a persona recebe o link no celular, **Quando** abre a página, **Então** entende em segundos o que é oferecido e para quem.
- 🟡 **Dado** que ela não fala português, **Quando** troca o idioma para EN, **Então** todo o conteúdo — inclusive o FAQ — muda, e a escolha persiste na próxima visita.
- 🟡 **Dado** que ela quer ver prova de qualidade, **Quando** percorre o portfólio, **Então** distingue claramente projetos em uso real de demonstrações, e cada card leva ao site publicado.
- 🟡 **Dado** que ela tem uma dúvida sobre prazo ou serviço, **Quando** pergunta ao chatbot, **Então** recebe resposta coerente e, em caso de falha da API, uma mensagem clara de indisponibilidade.
- 🟡 **Dado** que ela se interessou, **Quando** clica na chamada de contato, **Então** chega ao WhatsApp ou ao perfil do Workana em um clique.

---

## Pendências de cobertura

🟡 Alvo numérico das três métricas de sucesso.
🟡 Conteúdo do FAQ (perguntas e respostas) que alimenta o chatbot.
🟡 Lista de projetos com categoria, descrição, imagem e link de cada um.
🟡 Prazo de entrega.
🟡 Textos finais em inglês.

---

Gerado por reversa-drafter em 2026-12-14
Fontes: ideation.md, personas.md
