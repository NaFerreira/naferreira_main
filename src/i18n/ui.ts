export const languages = {
  'pt-BR': {
    label: 'Português',
    skip: 'Pular para o conteúdo',
    menu: 'Menu',
    navLabel: 'Navegação principal',
    nav: {
      inicio: 'Início',
      servicos: 'Serviços',
      portfolio: 'Portfólio',
      chatbot: 'Chatbot',
    },
    hero: {
      eyebrow: 'Desenvolvedor web em Barretos',
      h1: 'Sites que vendem o seu negócio',
      lead: 'Landing-pages e sites para pequenos negócios: feitos para carregar no celular, aparecer no Google e receber contato sem depender de mensagem manual.',
      ctaPrimary: 'Ver os projetos',
      ctaSecondary: 'Falar no WhatsApp',
      whatsappMessage: 'Olá! Vi o site e quero conversar sobre um projeto.',
      fact: '9 projetos publicados · 2 em uso real',
      previewAlt: 'Logo do Ramos Country',
    },
    services: {
      eyebrow: 'O que eu faço',
      title: 'Quatro entregas, um resultado',
      items: [
        {
          title: 'Site vitrine',
          desc: 'Uma página que apresenta o negócio, os produtos e o jeito de comprar.',
        },
        {
          title: 'Agendamento automático',
          desc: 'O cliente escolhe o horário e recebe confirmação sem trocar mensagem.',
        },
        {
          title: 'Chatbot de atendimento',
          desc: 'Responde as dúvidas frequentes no idioma do visitante, a qualquer hora.',
        },
        {
          title: 'SEO técnico on-page',
          desc: 'Estrutura que o Google entende: título, descrição, dados estruturados e velocidade.',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Portfólio',
      title: 'Trabalhos publicados',
      note: 'Do mais recente ao primeiro: os projetos antigos foram feitos à mão em HTML5 e CSS, antes do Astro e do Tailwind.',
      filterLabel: 'Filtrar projetos',
      filters: { all: 'Todos', real: 'Uso real', demo: 'Demonstração' },
      badge: { real: 'Em uso real', demo: 'Demonstração' },
      count: '{visible} de {total} projetos',
      visit: 'Abrir o site',
      credit: 'Layout original de',
      empty: 'Nenhum projeto nesta categoria.',
    },
    statement: {
      text: 'Seu site precisa aparecer no Google, carregar no celular e transformar visita em orçamento.',
      accent: ['Google', 'orçamento'],
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      built: 'Feito com Astro e Tailwind CSS.',
      contact: 'Contato',
      contactPage: 'Contato',
      about: 'Sobre',
      privacy: 'Política de privacidade',
      legalLabel: 'Links do site',
    },
    faq: {
      eyebrow: 'Perguntas frequentes',
      title: 'Dúvidas comuns, respondidas por texto',
      lead: 'As respostas abaixo são as mesmas que o assistente do site usa no atendimento.',
      items: [
        {
          question: 'O que você faz?',
          answer:
            'Crio sites e landing pages para pequenos negócios: uma página que apresenta o negócio, mostra o trabalho e leva o visitante ao WhatsApp.',
        },
        {
          question: 'Quem é você?',
          answer:
            'Eu sou o Paragon, o chatbot responsável pelo atendimento. Estou aqui para responder as dúvidas mais comuns e ajudar você a entender melhor o trabalho do meu amigo Natan.',
        },
        {
          question: 'Quais tecnologias e ferramentas você usa?',
          answer:
            'Depende. Para landing pages básicas utilizamos Astro e Tailwind CSS; se precisar de JavaScript, utilizamos React. Para chatbot, utilizamos a API do Google Gemini e o servidor da Cloudflare. Para outros tipos de aplicação, depende da necessidade.',
        },
        {
          question: 'O site funciona bem no celular?',
          answer: 'Sim. O layout nasce no celular e é testado em 375, 768 e 1280 px.',
        },
        {
          question: 'Você faz manutenção depois da entrega?',
          answer:
            'Sim. A manutenção é firmada em contrato, com valor definido entre contratado e contratante. O valor depende do tipo de aplicação, do tamanho e das ferramentas envolvidas, e é um preço fixo que inclui alterações no site como edições no layout e adição de imagens e vídeos.',
        },
        {
          question: 'Qual é o prazo?',
          answer:
            'Depende do tamanho da aplicação e da demanda atual. Para landing pages mais básicas, o prazo costuma ser de algumas horas — se houver demanda no momento, você entra na fila. Para aplicações maiores, com chatbot ou agendador automático, o prazo pode ser maior, levando alguns dias.',
        },
        {
          question: 'Quanto custa?',
          answer:
            'O valor depende do escopo do projeto. Fala comigo no WhatsApp que eu passo o orçamento depois de entender o que você precisa.',
        },
        {
          question: 'Como funciona o atendimento?',
          answer:
            'Você fala direto comigo pelo WhatsApp ou pelo e-mail naferreira.dev@gmail.com, sem formulário e sem intermediário.',
        },
        {
          question: 'Você atende cliente fora de Barretos?',
          answer: 'Com certeza! Atendemos o mundo inteiro.',
        },
        {
          question: 'Onde fica hospedado o site?',
          answer:
            'O site fica hospedado na Cloudflare ou no GitHub Pages e é direcionado para o domínio que você tiver. No Brasil, o mais comum é o Registro.br: você faz a conta e paga o domínio, e o Natan direciona o site para você. Fora do Brasil, você contrata o serviço de domínio de sua preferência e o Natan entrega os IPs e o CNAME para você configurar.',
        },
        {
          question: 'Esse chat é uma pessoa?',
          answer:
            'Não. Sou o Paragon, um assistente com IA que responde com base neste site; quando não sabe, encaminha para o WhatsApp.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos falar do seu projeto',
      lead: 'Atendimento remoto para todo o Brasil e o exterior. Você fala direto comigo, sem formulário e sem intermediário.',
      whatsapp: 'Falar no WhatsApp',
      email: 'Enviar e-mail',
      workana: 'Ver perfil no Workana',
      locationLabel: 'Onde estou',
      location: 'Barretos, São Paulo · Brasil',
    },
    chat: {
      open: 'Abrir o chat',
      close: 'Fechar o chat',
      title: 'Assistente do site',
      subtitle: 'Responde sobre o serviço, a qualquer hora.',
      greeting:
        'Oi! Posso responder sobre os serviços, as tecnologias e o jeito de trabalhar. O que você quer saber?',
      suggestionsLabel: 'Perguntas frequentes',
      suggestions: [
        'Quanto custa um site?',
        'Quais tecnologias você usa?',
        'O site funciona no celular?',
        'Onde o site fica hospedado?',
        'Quem é você?',
      ],
      placeholder: 'Escreva sua pergunta',
      send: 'Enviar pergunta',
      you: 'Você',
      assistant: 'Assistente',
      counter: '{used} de 600 caracteres',
      loading: 'Esperando a resposta',
      error: 'Não consegui responder agora.',
      retry: 'Tentar de novo',
      rateLimited: 'Muitas perguntas em pouco tempo. Aguarde um minuto.',
      unavailable: 'O assistente está em aperfeiçoamento. Fale comigo no WhatsApp.',
      whatsapp: 'Prefere falar direto? WhatsApp',
      whatsappCta: 'Falar no WhatsApp',
      faqAgain: 'Gostaria de ver o FAQ novamente?',
    },
    chatbot: {
      eyebrow: 'Chatbot',
      title: 'Um assistente que responde as dúvidas do site',
      lead: 'O assistente que abre no canto da tela responde no idioma da página, usa o FAQ deste site e encaminha para o WhatsApp quando não sabe.',
      points: [
        'A chave da IA fica no servidor, nunca no navegador.',
        'Cada pergunta passa por limite de uso para proteger a cota.',
        'O site não guarda as conversas.',
      ],
      cta: 'Abrir o chat',
      proof: {
        label: 'Resultado real',
        project: 'Ramos Country no PageSpeed Insights',
        meta: 'Desktop · 03/12/2026',
        alt: 'PageSpeed Insights do Ramos Country (desktop, 03/12/2026): 100 em desempenho, acessibilidade, práticas recomendadas e SEO.',
        score: '100 em Desempenho, Acessibilidade, Práticas recomendadas e SEO.',
        link: 'Ver relatório do PageSpeed',
        stack: 'Chat e detecção de idioma rodam em Cloudflare Workers. IA com Google Gemini.',
      },
    },
    languageName: 'Idioma',
  },
  en: {
    label: 'English',
    skip: 'Skip to content',
    menu: 'Menu',
    navLabel: 'Main navigation',
    nav: {
      inicio: 'Home',
      servicos: 'Services',
      portfolio: 'Portfolio',
      chatbot: 'Chatbot',
    },
    hero: {
      eyebrow: 'Web developer in Barretos, Brazil',
      h1: 'Websites built to sell your work',
      lead: 'Landing pages and websites for small businesses: built to load on a phone, show up on Google and take enquiries without manual replies.',
      ctaPrimary: 'See the projects',
      ctaSecondary: 'Chat on WhatsApp',
      whatsappMessage: 'Hi! I saw your site and want to talk about a project.',
      fact: '9 projects published · 2 live in production',
      previewAlt: 'Ramos Country logo',
    },
    services: {
      eyebrow: 'What I do',
      title: 'Four deliveries, one result',
      items: [
        {
          title: 'Showcase website',
          desc: 'One page that presents the business, the products and how to buy.',
        },
        {
          title: 'Automatic scheduling',
          desc: 'The client picks a time slot and gets a confirmation without messaging.',
        },
        {
          title: 'Customer chat',
          desc: 'Answers frequent questions in the visitor language, at any hour.',
        },
        {
          title: 'On-page technical SEO',
          desc: 'Structure Google reads: title, description, structured data and speed.',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Portfolio',
      title: 'Published work',
      note: 'From the newest to the first one: the early projects were hand-written in HTML5 and CSS, before Astro and Tailwind.',
      filterLabel: 'Filter projects',
      filters: { all: 'All', real: 'Live', demo: 'Demo' },
      badge: { real: 'Live', demo: 'Demo' },
      count: '{visible} of {total} projects',
      visit: 'Open the site',
      credit: 'Original layout by',
      empty: 'No projects in this category.',
    },
    statement: {
      text: 'Your site has to show up on Google, load on a phone and turn a visit into a quote.',
      accent: ['Google', 'quote'],
    },
    footer: {
      rights: 'All rights reserved.',
      built: 'Built with Astro and Tailwind CSS.',
      contact: 'Contact',
      contactPage: 'Contact',
      about: 'About',
      privacy: 'Privacy policy',
      legalLabel: 'Site links',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Common questions, answered in text',
      lead: 'The answers below are the same ones the site assistant uses.',
      items: [
        {
          question: 'What do you do?',
          answer:
            'I build websites and landing pages for small businesses: one page that presents the business, shows the work and leads the visitor to WhatsApp.',
        },
        {
          question: 'Who are you?',
          answer:
            'I am Paragon, the chatbot responsible for this conversation. I am here to answer the most common questions and help you better understand my friend Natan’s work.',
        },
        {
          question: 'Which technologies and tools do you use?',
          answer:
            'It depends. For basic landing pages we use Astro and Tailwind CSS; when JavaScript is needed, we use React. For the chatbot, we use the Google Gemini API and the Cloudflare server. For other kinds of applications, it depends on the need.',
        },
        {
          question: 'Does the site work on a phone?',
          answer: 'Yes. The layout starts on the phone and is tested at 375, 768 and 1280 px.',
        },
        {
          question: 'Do you provide maintenance after delivery?',
          answer:
            'Yes. Maintenance is agreed in a contract with a fixed price set between contractor and client. The price depends on the type of application, its size and the tools involved, and it includes changes to the site such as layout edits and adding images and videos.',
        },
        {
          question: 'What is the typical timeline?',
          answer:
            'It depends on the size of the application and the current demand. For basic landing pages it usually takes a few hours — if there is demand at the moment, you join the queue. For larger applications, such as ones with a chatbot or an automatic scheduler, it can take a few days.',
        },
        {
          question: 'How much does it cost?',
          answer:
            'The price depends on the project scope. Message me on WhatsApp and I will send a quote after understanding what you need.',
        },
        {
          question: 'How does the conversation work?',
          answer:
            'You talk to me directly on WhatsApp or by email at naferreira.dev@gmail.com, with no form and no middleman.',
        },
        {
          question: 'Do you work with clients outside Barretos?',
          answer: 'Absolutely! We work with clients anywhere in the world.',
        },
        {
          question: 'Where is the site hosted?',
          answer:
            'The site is hosted on Cloudflare or GitHub Pages and is pointed to the domain you already have. In Brazil, the most common registrar is Registro.br: you create the account and pay for the domain, and Natan points the site to it. Outside Brazil, you choose your own domain provider and Natan hands over the IPs and CNAME so you can configure them.',
        },
        {
          question: 'Is this chat a person?',
          answer:
            'No. I am Paragon, an AI assistant that answers from this site; when I do not know, I point you to WhatsApp.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's talk about your project",
      lead: 'Remote service across Brazil and abroad. You talk directly with me, with no form and no middleman.',
      whatsapp: 'Chat on WhatsApp',
      email: 'Send an email',
      workana: 'View Workana profile',
      locationLabel: 'Where I am',
      location: 'Barretos, São Paulo · Brazil',
    },
    chat: {
      open: 'Open chat',
      close: 'Close chat',
      title: 'Site assistant',
      subtitle: 'Answers about the service, at any hour.',
      greeting:
        'Hi! I can answer about the services, the technologies and how the work happens. What do you want to know?',
      suggestionsLabel: 'Frequent questions',
      suggestions: [
        'How much does a website cost?',
        'Which technologies do you use?',
        'Does the site work on a phone?',
        'Where is the site hosted?',
        'Who are you?',
      ],
      placeholder: 'Type your question',
      send: 'Send question',
      you: 'You',
      assistant: 'Assistant',
      counter: '{used} of 600 characters',
      loading: 'Waiting for the answer',
      error: 'I could not answer right now.',
      retry: 'Try again',
      rateLimited: 'Too many questions in a short time. Wait a minute.',
      unavailable: 'The assistant is still being improved. Message me on WhatsApp.',
      whatsapp: 'Prefer to talk directly? WhatsApp',
      whatsappCta: 'Chat on WhatsApp',
      faqAgain: 'Would you like to see the FAQ again?',
    },
    chatbot: {
      eyebrow: 'Chatbot',
      title: 'An assistant that answers the site questions',
      lead: 'The assistant that opens in the corner of the screen answers in the page language, uses this site FAQ and points to WhatsApp when it does not know.',
      points: [
        'The AI key stays on the server, never in the browser.',
        'Every question goes through a usage limit to protect the quota.',
        'The site does not keep the conversations.',
      ],
      cta: 'Open the chat',
      proof: {
        label: 'Real result',
        project: 'Ramos Country on PageSpeed Insights',
        meta: 'Desktop · Dec 3, 2026',
        alt: 'Ramos Country PageSpeed Insights (desktop, Dec 3, 2026): 100 in performance, accessibility, best practices and SEO.',
        score: '100 in Performance, Accessibility, Best Practices and SEO.',
        link: 'See the PageSpeed report',
        stack: 'Chat and language detection run on Cloudflare Workers. AI with Google Gemini.',
      },
    },
    languageName: 'Language',
  },
} as const;

export type Lang = keyof typeof languages;
export const t = (lang: Lang) => languages[lang];
