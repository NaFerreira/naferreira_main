# Auditoria de SEO e AdSense, naferreira

**Data:** 2026-12-19
**Escopo:** SEO técnico on-page, preparação para revisão do Google AdSense, acessibilidade e responsividade das páginas novas.

## Resumo

O site já tinha uma boa base técnica: HTTPS com redirecionamento 301, canônico, `hreflang`, HTML semântico, imagens com `alt` e `robots.txt` liberando a indexação. Faltavam os itens que mais pesam na revisão do AdSense: política de privacidade, aviso de cookies de publicidade, `ads.txt`, sitemap, imagem de compartilhamento, conteúdo visível suficiente e dados estruturados.

Todos os itens de código foram implementados neste bloco. O que depende da conta do Google ficou documentado no fim deste relatório.

## O que foi implementado

- **AdSense:** snippet oficial no `<head>` de todas as páginas (`ca-pub-7389204852523305`), meta tag `google-adsense-account` e `public/ads.txt` com a linha `google.com, pub-7389204852523305, DIRECT, f08c47fec0942fa0`.
- **Consentimento:** Consent Mode v2 com sinais de análise e publicidade negados por padrão; o banner agora cobre análise e publicidade, liga para a política de privacidade, atualiza o consentimento ao aceitar/recusar e remove cookies conhecidos de anúncio e análise ao recusar. O link “Preferências de cookies” continua no rodapé.
- **Política de privacidade:** páginas em PT (`/privacidade/`) e EN (`/en/privacy/`) com controlador (Natan Borges Ferreira, Barretos-SP, naferreira.dev@gmail.com), dados tratados, cookies, divulgação do Google AdSense e de terceiros, links de opt-out, bases legais da LGPD, direitos do titular, compartilhamento e transferência internacional.
- **Conteúdo e confiança:** o texto principal da home passou de 472 para cerca de 916 palavras em PT (929 em EN) com FAQ visível (11 perguntas e respostas já usadas pelo chatbot) e seção de contato. Foram criadas as páginas Sobre e Contato em PT/EN (`/sobre/`, `/en/about/`, `/contato/`, `/en/contact/`), usando apenas fatos confirmados.
- **SEO técnico:** títulos e descrições únicos por idioma e dentro dos limites (título ≤ 60, descrição 120–155), `x-default` apontando para a versão padrão de cada par, JSON-LD com `Person`, `ProfessionalService` e `WebSite`, Open Graph/Twitter com imagem 1200×630 por idioma (`public/og/og-pt.png` e `og-en.png`), `robots.txt` com `Sitemap:`, `sitemap.xml` (cópia do `sitemap-0.xml`) e `sitemap-index.xml` via `@astrojs/sitemap` com `hreflang` recíproco e página 404 personalizada com `noindex`.
- **Navegação:** rodapé com links para Sobre, Contato e Política de privacidade no idioma da página.
- **Testes:** nova suíte `tests/seo.spec.ts` cobrindo metadados, JSON-LD, imagens OG, privacidade, FAQ, contato, sitemap, `ads.txt`, 404 e overflow horizontal; suíte de consentimento atualizada para o Consent Mode e para a remoção de cookies de anúncio.

## Resultado técnico

| Dimensão | Avaliação | Observação |
|---|---|---|
| Acessibilidade | Boa | Um `h1` por página, headings em ordem, links com foco visível, contraste da paleta mantido, imagens com `alt`; links externos com `rel="noopener noreferrer"`. |
| Performance | Boa | Site estático, imagens WebP com dimensões, lazy loading fora da primeira dobra; fontes e AdSense continuam sendo recursos externos. |
| Temática/tokens | Boa | Páginas novas usam os mesmos tokens e classes do design brief. |
| Responsividade | Boa | Testado em 375, 768 e 1280 px; sem rolagem horizontal nas páginas novas. |
| Integridade | Boa | Conteúdo novo baseado apenas em fatos do site e nos dados confirmados; nenhum depoimento, número ou promessa inventada. |

## Pendências fora do código (conta Google / operação)

1. **CMP certificada para EEE, Reino Unido e Suíça:** o Consent Mode v2 e o banner próprio estão prontos, mas o Google exige uma CMP certificada para anúncios personalizados nessas regiões. Ativar em AdSense → Privacidade e mensagens (CMP do Google) ou contratar uma CMP certificada.
2. **Search Console:** verificar `naferreira.com.br`, enviar `https://naferreira.com.br/sitemap-index.xml` e pedir indexação das páginas novas.
3. **AdSense:** após o deploy, conferir `https://naferreira.com.br/ads.txt`, verificar o site na aba Sites e solicitar a revisão. A aprovação depende da análise do Google e do histórico da conta.
4. **Anúncios:** não foram inseridos blocos de anúncio manuais; depois da aprovação, evitar posicionamento ao lado dos botões de WhatsApp/chat para não gerar cliques acidentais.
5. **Conteúdo:** manter o FAQ visível e o FAQ do chatbot sincronizados quando as respostas mudarem.

## O que não foi possível testar localmente

- A execução real do script do AdSense e a aprovação do Google (os testes interceptam o script para não chamar o Google de verdade).
- Lighthouse/PageSpeed Insights e o teste de resultados enriquecidos do Google (ferramentas externas, rodar após o deploy).
- Textos legais não passaram por revisão jurídica; a política foi escrita a partir do funcionamento real do site.
