# Spec: Contato e Conversão

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define os caminhos de contato da página: WhatsApp e e-mail ativos, com mensagem já escrita, e o espaço reservado para o Workana. Ela existe para que o visitante chegue ao orçamento em um clique, sem formulário e sem cadastro.

---

## 2. Contexto e Motivação

**Problema:** A persona decide contratar pelo WhatsApp. Se a página não oferece esse caminho no fim de cada seção, ela fecha a aba e a conversa esfria.

**Evidências:** O sexto passo da jornada é iniciar contato ou pedir orçamento. A métrica central do PRD é orçamento fechado com origem na vitrine.

**Por que agora:** Os canais de contato são o fim da jornada e dependem do número e do e-mail que ainda precisam ser informados.

---

## 3. Goals (Objetivos)

- G-01: O visitante abre o WhatsApp com uma mensagem sobre o serviço que viu.
- G-02: O visitante encontra um caminho de contato no fim de cada seção principal.
- G-03: Nenhum link de contato fica quebrado.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Cliques no WhatsApp por visita | sem medição | ≥ 15% | 3 meses |
| Links de contato quebrados | sem medição | 0 | entrega |
| Cliques para chegar ao contato | 1 | 1 | entrega |

---

## 4. Non-Goals

- NG-01: Sem formulário próprio de contato; o contato acontece por WhatsApp ou e-mail.
- NG-02: Sem backend de envio de e-mail ou serviço de terceiros.
- NG-03: Sem automação de resposta ou chatbot fora da página.
- NG-04: Sem plataforma de métricas ou cookies de rastreamento nesta versão.

---

## 5. Usuários e Personas

**Usuário primário:** Pequena empreendedora local que já viu o portfólio e quer falar sobre o negócio dela.

**Usuário secundário:** Cliente do Workana que prefere perguntar antes de abrir proposta na plataforma.

**Jornada atual:** Procura um telefone no rodapé ou desiste e fecha a página.

**Jornada futura:** Encontra o botão de WhatsApp no fim do portfólio e abre a conversa com o assunto já escrito.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve exibir um botão de WhatsApp com mensagem pré-preenchida diferente por idioma. | Must | O link `wa.me` contém o texto codificado no idioma da página. |
| RF-02 | O sistema deve exibir um link de e-mail com assunto pré-preenchido. | Must | O link `mailto:` abre o cliente de e-mail com assunto e corpo definidos. |
| RF-03 | O sistema deve exibir o botão de contato ao fim de cada seção principal. | Should | Portfólio, serviços e chatbot terminam com o mesmo botão. |
| RF-04 | O sistema deve abrir o Workana somente quando a URL estiver configurada. | Must | Sem URL configurada, nenhum link do Workana é renderizado. |
| RF-05 | O sistema deve abrir links externos com `target="_blank"` e `rel="noopener noreferrer"`. | Must | A inspeção do HTML mostra os dois atributos em 100% dos links externos. |
| RF-06 | O sistema deve exibir o contato também no rodapé, em todas as páginas. | Must | O rodapé da versão em português e da versão em inglês contém WhatsApp e e-mail. |
| RF-07 | O sistema deve oferecer cópia do e-mail quando o aplicativo de e-mail não abrir. | Could | O botão de copiar mostra confirmação visual após copiar. |

### 6.2 Fluxo Principal

1. O usuário termina de ver o portfólio.
2. O sistema exibe o botão de WhatsApp com o texto de conversa.
3. O usuário clica no botão.
4. O sistema abre o WhatsApp com a mensagem pronta.
5. Resultado: a conversa começa com o assunto identificado.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, visitante sem aplicativo de WhatsApp:**
1. O usuário clica no botão no computador.
2. O sistema abre a versão web do WhatsApp com a mensagem.

**Fluxo Alternativo B, visitante que prefere e-mail:**
1. O usuário clica no link de e-mail.
2. O sistema abre o cliente de e-mail com assunto e corpo.
3. O usuário envia a mensagem.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Área de toque dos botões de contato | ≥ 44 px | Uso no celular |
| RNF-02 | Contraste dos botões | ≥ 4.5:1 | WCAG 2.1 AA |
| RNF-03 | Peso do bloco de contato | < 10 KB | Sem imagem adicional |
| RNF-04 | Abertura do aplicativo | < 1000 ms | Do clique até a mudança de aplicativo |

---

## 8. Design e Interface

**Componentes afetados:** bloco de contato ao fim das seções, rodapé, botão flutuante de WhatsApp no celular.

**Comportamento esperado:** O botão principal usa o nome do canal e a ação, por exemplo "Falar no WhatsApp". No celular, o botão aparece fixo no rodapé da tela apenas na seção de contato.

**Estados da UI:**
- Estado vazio: sem número configurado, o bloco mostra apenas o e-mail.
- Estado de carregamento: não se aplica.
- Estado de erro: falha ao copiar o e-mail exibe aviso de indisponibilidade.
- Estado de sucesso: cópia do e-mail exibe confirmação por 3 s.

---

## 9. Modelo de Dados

Não se aplica. Número, e-mail e URL do Workana ficam em configuração de conteúdo, sem persistência no navegador.

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| WhatsApp por link `wa.me` | Obrigatória | O bloco de contato exibe apenas o e-mail |
| Cliente de e-mail do visitante | Opcional | O visitante usa a cópia do endereço |
| Perfil no Workana | Opcional | O botão do Workana fica oculto até a URL existir |
| Dicionário de idioma | Obrigatória | A mensagem pré-preenchida cai para o português |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | Número de WhatsApp ausente | O sistema oculta o botão de WhatsApp e mantém o e-mail |
| EC-02 | URL do Workana ausente | O sistema não renderiza o botão do Workana |
| EC-03 | Cliente de e-mail não instalado | O sistema oferece o botão de copiar endereço |
| EC-04 | Cópia bloqueada pelo navegador | O sistema exibe o endereço em texto selecionável |
| EC-05 | Link externo sem destino válido | O teste de links falha antes do deploy e o botão é corrigido |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica.
- **Autorização:** não se aplica.
- **Dados sensíveis:** a mensagem pré-preenchida não contém dado do visitante.
- **Auditoria:** não se aplica.

---

## 13. Plano de Rollout

- **Estratégia:** publicar com o WhatsApp e o e-mail configurados; o Workana entra quando a conta existir.
- **Rollback:** desativar o botão de contato por configuração e manter o rodapé.
- **Monitoramento pós-deploy:** conferir links, cliques e erros 404 nos primeiros dias.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | Qual número de WhatsApp será usado? | Alto | Natan | antes do código |
| OQ-02 | Qual endereço de e-mail será exibido? | Alto | Natan | antes do código |
| OQ-03 | Quando a conta do Workana será criada para ativar o placeholder? | Baixo | Natan | depois do MVP |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| WhatsApp como canal principal | Formulário com backend | É o canal que a persona já usa e não exige servidor |
| Workana condicional | Botão sempre visível | Evita link quebrado antes de a conta existir |
| Sem plataforma de métricas | Instalar rastreador | Reduz cookies e dispensa aviso de consentimento nesta versão |

---

Gerado por reversa-spec-sdd em 2026-12-14
