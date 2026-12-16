# Spec: Chatbot FAQ

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define a interface do chatbot de perguntas frequentes: botão de abertura, painel de conversa, envio de pergunta, exibição da resposta e estados de carregamento, erro e limite. O chatbot atende dúvidas do visitante e serve como demonstração de capacidade técnica dentro da própria página.

---

## 2. Contexto e Motivação

**Problema:** O visitante tem dúvidas sobre prazo, tipo de site e tecnologia antes de pedir orçamento. Sem resposta na página, ele sai e pergunta em outro lugar.

**Evidências:** O quinto passo da jornada da persona é perguntar ao chatbot. O PRD trata o chatbot como prova de competência, não como enfeite.

**Por que agora:** A interface depende da decisão de proxy no Cloudflare Worker e do idioma selecionado na página; os três componentes são entregues juntos.

---

## 3. Goals (Objetivos)

- G-01: O visitante faz uma pergunta sobre o serviço e recebe resposta no idioma da página.
- G-02: O visitante entende o que fazer quando o chatbot não sabe a resposta.
- G-03: A interface funciona por teclado e por leitor de tela.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Tempo até a primeira resposta | sem medição | < 8000 ms | entrega |
| Perguntas respondidas sem erro | sem medição | ≥ 98% | 3 meses |
| Erros de acessibilidade no painel | sem medição | 0 | entrega |

---

## 4. Non-Goals

- NG-01: Sem histórico de conversa entre visitas; a conversa vive apenas na sessão.
- NG-02: Sem envio de arquivo, áudio ou imagem.
- NG-03: Sem transbordo para atendente humano dentro do painel; o caminho é o WhatsApp.
- NG-04: Sem treinamento de modelo próprio; o conteúdo do FAQ entra no prompt do sistema.

---

## 5. Usuários e Personas

**Usuário primário:** Pequena empreendedora local com dúvida sobre prazo, tipo de site ou forma de trabalho.

**Usuário secundário:** Cliente do Workana que testa o chatbot para avaliar a capacidade técnica.

**Jornada atual:** Sai da página e manda mensagem no WhatsApp para tirar a dúvida.

**Jornada futura:** Abre o chatbot, pergunta e decide se inicia contato.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve exibir um botão flutuante com rótulo acessível que abre e fecha o painel de conversa. | Must | O botão alterna o painel e informa o estado expandido para o leitor de tela. |
| RF-02 | O sistema deve exibir até três sugestões de pergunta frequente antes da primeira mensagem. | Should | As sugestões aparecem no painel aberto e preenchem o campo ao clicar. |
| RF-03 | O usuário deve poder enviar uma pergunta de até 600 caracteres por Enter ou pelo botão de envio. | Must | Perguntas com 601 caracteres são bloqueadas com contador visível. |
| RF-04 | O sistema deve exibir a mensagem do visitante e a resposta em blocos distintos. | Must | O painel distingue remetente por posição e por rótulo acessível. |
| RF-05 | O sistema deve exibir indicador de carregamento enquanto espera a resposta. | Must | O indicador aparece em até 200 ms após o envio e some ao receber a resposta. |
| RF-06 | O sistema deve responder no idioma da página em que o visitante está. | Must | A pergunta enviada pela versão em inglês recebe resposta em inglês. |
| RF-07 | O sistema deve informar que está em aperfeiçoamento e oferecer link para o WhatsApp quando não souber a resposta. | Must | A mensagem de aperfeiçoamento contém um botão que abre o WhatsApp com texto pré-preenchido. |
| RF-08 | O sistema deve anunciar novas mensagens em região viva para leitores de tela. | Must | Cada resposta é anunciada uma única vez. |
| RF-09 | O usuário deve poder fechar o painel com Escape e com o botão de fechar. | Should | Escape fecha o painel e devolve o foco ao botão flutuante. |
| RF-10 | O sistema deve permitir reenviar a última pergunta após uma falha. | Should | O botão de tentar de novo reenvia o mesmo texto sem redigitar. |

### 6.2 Fluxo Principal

1. O usuário clica no botão do chatbot no canto da página.
2. O sistema abre o painel com uma saudação e até três sugestões.
3. O usuário digita a pergunta e pressiona Enter.
4. O sistema exibe a pergunta e o indicador de carregamento.
5. O sistema envia a pergunta ao worker e recebe a resposta.
6. O sistema exibe a resposta e anuncia para o leitor de tela.
7. Resultado: o visitante tem a dúvida respondida sem sair da página.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, pergunta fora do FAQ:**
1. O modelo responde que está em aperfeiçoamento.
2. O sistema exibe o botão de WhatsApp com mensagem pré-preenchida.

**Fluxo Alternativo B, falha na API:**
1. O sistema recebe erro do worker.
2. O sistema exibe aviso de indisponibilidade com botão de tentar de novo.
3. O usuário tenta de novo ou segue para o WhatsApp.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Peso inicial do chatbot | < 40 KB comprimido | Carregado sob demanda após interação |
| RNF-02 | Foco preso no painel aberto | 100% dos controles alcançáveis | Ordem de tabulação lógica |
| RNF-03 | Contraste do texto do chat | ≥ 4.5:1 | WCAG 2.1 AA |
| RNF-04 | Tempo máximo de espera | 15000 ms | Depois disso o sistema mostra erro |

---

## 8. Design e Interface

**Componentes afetados:** botão flutuante, painel de conversa, lista de mensagens, campo de texto, botão de envio, botão de WhatsApp.

**Comportamento esperado:** Em telas a partir de 768 px o painel abre com 380 px de largura no canto inferior direito. No celular ocupa a largura toda menos 16 px de margem. O campo de texto cresce até três linhas.

**Estados da UI:**
- Estado vazio: painel com saudação e sugestões.
- Estado de carregamento: indicador de três pontos e campo desativado.
- Estado de erro: aviso de indisponibilidade com botão de tentar de novo.
- Estado de sucesso: resposta exibida e foco no fim da conversa.

---

## 9. Modelo de Dados

```
Mensagem {
  remetente: "visitante" | "chatbot"   // quem falou
  texto: string                        // conteúdo exibido
  enviada_em: data e hora              // ordenação
}
```

A conversa fica apenas em memória e é descartada ao recarregar a página.

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| Worker de chat no Cloudflare | Obrigatória | O painel exibe aviso de indisponibilidade e oferece WhatsApp |
| API do Gemini | Obrigatória | O worker responde erro e o painel mostra a mensagem de falha |
| Link do WhatsApp | Opcional | O botão de transbordo fica oculto |
| Dicionário de idioma | Obrigatória | A saudação e as sugestões caem para o português |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | Pergunta vazia | O sistema mantém o botão de envio desativado e não faz chamada |
| EC-02 | Pergunta com 601 caracteres | O sistema bloqueia o envio e mostra o contador em vermelho |
| EC-03 | Limite de requisições atingido | O sistema exibe aviso para aguardar e oferece o WhatsApp |
| EC-04 | Timeout de 15 s na resposta | O sistema exibe erro com botão de tentar de novo |
| EC-05 | API do Gemini indisponível | O worker responde erro e o painel mostra indisponibilidade sem travar |
| EC-06 | Leitor de tela com painel aberto | O sistema anuncia a resposta uma única vez na região viva |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica; o chatbot é público.
- **Autorização:** não se aplica.
- **Dados sensíveis:** o texto da pergunta é enviado ao worker e repassado ao Gemini. Nenhuma mensagem é gravada em banco.
- **Auditoria:** o worker registra apenas data, idioma e código de status, sem o conteúdo da pergunta.

---

## 13. Plano de Rollout

- **Estratégia:** publicar o painel com o worker já em produção; o botão fica oculto se a URL do worker não estiver configurada.
- **Rollback:** desativar o botão flutuante por configuração e manter o link de WhatsApp na seção de contato.
- **Monitoramento pós-deploy:** acompanhar taxa de erro, tempo de resposta e limite de requisições nas primeiras 48 h.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | Quais três perguntas entram como sugestão inicial? | Médio | Natan | antes do código |
| OQ-02 | O painel deve abrir sozinho após 20 s de permanência? | Baixo | Natan | depois do MVP |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| Painel sob demanda | Janela aberta na carga | Não cobre o conteúdo e não pesa na primeira dobra |
| Transbordo para WhatsApp | Formulário dentro do chat | O WhatsApp já é o canal que a persona usa |
| Conversa sem persistência | Histórico em banco | Reduz custo e evita guardar dado pessoal |
| Prova técnica na seção do chatbot | Nova seção de resultados ou selo de terceiro | O resultado real de PageSpeed do Ramos Country e o uso de Cloudflare Workers/Gemini ficam junto à demonstração do chat, com link para o relatório e sem selo/logo de terceiro |

---

Gerado por reversa-spec-sdd em 2026-12-14
