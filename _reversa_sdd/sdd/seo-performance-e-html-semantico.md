# Spec: SEO, Performance e HTML Semântico

**Versão:** 1.0
**Status:** Rascunho
**Autor:** reversa-spec-sdd
**Data:** 2026-12-14
**Reviewers:** N/A

---

## 1. Resumo

Esta spec define o SEO técnico on-page do site: HTML semântico, títulos e descrições por idioma, dados estruturados, sitemap, robots, página 404 e limites de performance. Ela existe porque o visitante precisa encontrar a página no Google e porque o próprio site vende SEO como serviço.

---

## 2. Contexto e Motivação

**Problema:** Uma página bonita que o Google não entende não gera orçamento. Marcação genérica em `div`, títulos fora de ordem e imagens sem texto alternativo reduzem a indexação e a acessibilidade.

**Evidências:** O PRD inclui SEO técnico on-page como serviço oferecido. A persona chega por busca ou por link compartilhado no Workana.

**Por que agora:** A semântica vale para todas as seções e precisa nascer junto com o HTML; corrigir depois custa retrabalho em oito componentes.

---

## 3. Goals (Objetivos)

- G-01: O Google indexa as duas versões do site com títulos e descrições próprios.
- G-02: A página passa nos testes de dados estruturados sem erro.
- G-03: A página carrega os indicadores de performance dentro dos limites definidos.

**Métricas de sucesso:**

| Métrica | Baseline atual | Target | Prazo |
|---|---|---|---|
| Pontuação de SEO no Lighthouse | sem medição | ≥ 95 | entrega |
| Pontuação de performance no Lighthouse mobile | sem medição | ≥ 90 | entrega |
| Maior renderização de conteúdo | sem medição | < 2500 ms | entrega |
| Erros no teste de dados estruturados | sem medição | 0 | entrega |

---

## 4. Non-Goals

- NG-01: Sem SEO contínuo; não há acompanhamento mensal, ajuste recorrente ou relatório de posição.
- NG-02: Sem construção de links externos ou compra de menções.
- NG-03: Sem calendário editorial, blog ou produção recorrente de conteúdo.
- NG-04: Sem SEO local com ficha de empresa no Google.
- NG-05: Sem anúncios pagos.
- NG-06: Sem plataforma de análise de audiência nesta versão.

---

## 5. Usuários e Personas

**Usuário primário:** Pequena empreendedora local que chega por busca no Google e avalia o serviço.

**Usuário secundário:** Natan, que quer que o site demonstre domínio de SEO técnico.

**Jornada atual:** A página não aparece em busca orgânica e depende de link compartilhado.

**Jornada futura:** A busca encontra a versão no idioma do visitante, com título e descrição que descrevem o serviço.

---

## 6. Requisitos Funcionais

### 6.1 Requisitos Principais

| ID | Requisito | Prioridade | Critério de Aceite |
|---|---|---|---|
| RF-01 | O sistema deve usar marcação semântica com `header`, `nav`, `main`, `section`, `footer` e um único `h1` por página. | Must | A inspeção encontra um `h1` e a ordem dos títulos segue de `h2` para `h3` sem salto. |
| RF-02 | O sistema deve gerar título com até 60 caracteres e descrição com 120 a 155 caracteres em cada idioma. | Must | As duas URLs têm título e descrição próprios e dentro do tamanho. |
| RF-03 | O sistema deve declarar endereço canônico em cada versão. | Must | O canônico da versão em inglês aponta para `/en/`. |
| RF-04 | O sistema deve declarar `hreflang` recíproco e `x-default` em cada versão. | Must | O validador encontra três anotações por página sem erro. |
| RF-05 | O sistema deve declarar dados estruturados de pessoa, de serviço profissional e de site. | Must | O teste de resultados enriquecidos encontra três blocos válidos e nenhum erro. |
| RF-06 | O sistema deve publicar `sitemap.xml` com as duas URLs e `robots.txt` apontando para o sitemap. | Must | As duas URLs respondem no sitemap e o robots referencia o arquivo. |
| RF-07 | O sistema deve exibir imagem de compartilhamento de 1200 por 630 pixels com texto alternativo. | Must | A prévia do link no WhatsApp e no Workana mostra a imagem. |
| RF-08 | O sistema deve entregar imagens em formato moderno, com largura, altura e texto alternativo declarados. | Must | O build falha quando uma imagem não tem texto alternativo. |
| RF-09 | O sistema deve exibir a mensagem de que os sites são construídos com SEO técnico para ranquear no Google. | Must | A frase aparece na seção de serviços nas duas versões. |
| RF-10 | O sistema deve servir página 404 com link para o início e status correto. | Must | Uma URL inexistente responde 404 e exibe a página personalizada. |
| RF-11 | O sistema deve carregar o chatbot apenas após interação do visitante. | Should | O JavaScript do chatbot não aparece no carregamento inicial da página. |

### 6.2 Fluxo Principal

1. O visitante faz uma busca e encontra a versão no idioma dele.
2. O sistema entrega título, descrição e dados estruturados corretos.
3. O visitante clica no resultado e abre a página.
4. O sistema renderiza o conteúdo principal em menos de 2500 ms.
5. O visitante navega pelas seções com marcação semântica e foco visível.
6. Resultado: o visitante chega ao contato com a página indexada corretamente.

### 6.3 Fluxos Alternativos

**Fluxo Alternativo A, compartilhamento no WhatsApp:**
1. O visitante compartilha o link.
2. O sistema entrega imagem, título e descrição de compartilhamento.
3. A prévia aparece completa na conversa.

**Fluxo Alternativo B, URL inexistente:**
1. O visitante abre um endereço antigo.
2. O sistema responde 404 com a página personalizada.
3. O visitante segue para o início pelo link.

---

## 7. Requisitos Não-Funcionais

| ID | Requisito | Valor alvo | Observação |
|---|---|---|---|
| RNF-01 | Maior renderização de conteúdo | < 2500 ms em 4G | Lighthouse mobile |
| RNF-02 | Deslocamento de layout acumulado | < 0.1 | Reserva de espaço para imagem e fonte |
| RNF-03 | Interatividade até o próximo quadro | < 200 ms | Medição de campo após 30 dias |
| RNF-04 | JavaScript inicial | < 150 KB comprimido | Sem biblioteca de terceiros no carregamento inicial |
| RNF-05 | Imagens | AVIF ou WebP | Fallback em PNG quando necessário |
| RNF-06 | Fontes | auto-hospedadas com troca imediata | Pré-carregar uma única fonte |

---

## 8. Design e Interface

**Componentes afetados:** todas as páginas, cabeçalho de metadados, página 404, imagens de projeto.

**Comportamento esperado:** Cada página entrega metadados no HTML gerado no build, sem depender de JavaScript. A imagem de compartilhamento acompanha cada idioma.

**Estados da UI:**
- Estado vazio: projeto sem imagem usa ilustração padrão com texto alternativo.
- Estado de carregamento: imagens abaixo da primeira dobra carregam sob demanda.
- Estado de erro: imagem quebrada exibe o texto alternativo.
- Estado de sucesso: página indexada com título, descrição e dados estruturados válidos.

---

## 9. Modelo de Dados

```
MetadadosPagina {
  titulo: texto          // até 60 caracteres
  descricao: texto       // 120 a 155 caracteres
  canonico: endereço     // URL da versão
  idioma: texto          // "pt-BR" ou "en"
  imagem_social: arquivo // 1200 por 630 pixels
}

DadosEstruturados {
  tipo: "Person" | "ProfessionalService" | "WebSite"
  nome: texto
  area_atendida: texto
  endereco_site: endereço
}
```

---

## 10. Integrações e Dependências

| Dependência | Tipo | Impacto se indisponível |
|---|---|---|
| Google Search Console | Opcional | A indexação não é verificada, o site continua no ar |
| Teste de resultados enriquecidos | Obrigatória no processo | A validação de dados estruturados fica sem conferência |
| Roteamento de idioma | Obrigatória | `hreflang` e sitemap não podem ser gerados |
| Build do Astro 7 | Obrigatória | Nenhuma página é publicada |

---

## 11. Edge Cases e Tratamento de Erros

| Cenário | Trigger | Comportamento esperado |
|---|---|---|
| EC-01 | Imagem sem texto alternativo no conteúdo | O build falha e indica o arquivo |
| EC-02 | Imagem de compartilhamento ausente | O sistema usa a imagem padrão do projeto |
| EC-03 | Título acima de 60 caracteres | O build emite aviso e o título é encurtado |
| EC-04 | Fonte web indisponível | O sistema usa a fonte de sistema após 3 s com deslocamento próximo de zero |
| EC-05 | URL inexistente acessada | O sistema responde 404 com a página personalizada |

---

## 12. Segurança e Privacidade

- **Autenticação:** não se aplica.
- **Autorização:** não se aplica.
- **Dados sensíveis:** os metadados não incluem dado pessoal além do nome profissional público.
- **Auditoria:** não se aplica.

---

## 13. Plano de Rollout

- **Estratégia:** validar metadados, sitemap e dados estruturados em homologação antes do primeiro push de produção.
- **Rollback:** reverter o commit das meta tags; o conteúdo continua acessível.
- **Monitoramento pós-deploy:** enviar o sitemap ao Search Console e conferir indexação em até 7 dias.

---

## 14. Open Questions

| # | Pergunta | Impacto | Dono | Prazo |
|---|---|---|---|---|
| OQ-01 | A área de atendimento deve citar Barretos e região no dado estruturado? | Médio | Natan | antes do código |
| OQ-02 | Quais palavras-chave orientam o título da página inicial? | Médio | Natan | antes do código |

---

## 15. Decisões Tomadas (Decision Log)

| Decisão | Alternativas consideradas | Racional |
|---|---|---|
| SEO técnico on-page | SEO contínuo com relatório mensal | O escopo pedido é a base técnica da página, sem manutenção recorrente |
| Dados estruturados de pessoa e serviço | Apenas dados de site | Descreve quem atende e o que oferece, o que a busca entende |
| Imagem de compartilhamento por idioma | Uma imagem para as duas versões | A prévia fala o idioma de quem recebe o link |

---

Gerado por reversa-spec-sdd em 2026-12-14
