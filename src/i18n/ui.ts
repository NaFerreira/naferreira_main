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
    },
    chat: {
      open: 'Abrir o chat',
      close: 'Fechar o chat',
      title: 'Chat em breve',
      desc: 'O assistente ainda está em construção. Enquanto isso, fale comigo direto no WhatsApp.',
      cta: 'Falar no WhatsApp',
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
    },
    chat: {
      open: 'Open chat',
      close: 'Close chat',
      title: 'Chat coming soon',
      desc: 'The assistant is still being built. In the meantime, message me directly on WhatsApp.',
      cta: 'Chat on WhatsApp',
    },
    languageName: 'Language',
  },
} as const;

export type Lang = keyof typeof languages;
export const t = (lang: Lang) => languages[lang];
