/**
 * Base de conhecimento do chatbot.
 *
 * Regra do projeto: só entra aqui o que é fato no site ou foi dito pelo Natan.
 * Assunto que não está nesta lista cai no caminho de "em aperfeiçoamento" e o
 * painel oferece o WhatsApp. Nada de prazo, preço ou promessa inventada.
 */
export type Lang = 'pt-BR' | 'en';

export interface FaqItem {
  question: string;
  answer: string;
  /** Radical/palavra-chave para o atalho local, sem acento e em minúsculas. */
  keywords: string[];
}

export const faq: Record<Lang, FaqItem[]> = {
  'pt-BR': [
    {
      question: 'O que você faz?',
      answer:
        'Crio sites e landing pages para pequenos negócios: uma página que apresenta o negócio, mostra o trabalho e leva o visitante ao WhatsApp.',
      keywords: ['o que voce faz', 'o que faz', 'o que voce desenvolve'],
    },
    {
      question: 'Quem é você?',
      answer:
        'Eu sou o Paragon, o chatbot responsável pelo atendimento. Estou aqui para responder as dúvidas mais comuns e ajudar você a entender melhor o trabalho do meu amigo Natan.',
      keywords: ['quem e voce', 'seu nome', 'qual seu nome', 'paragon', 'o que voce e'],
    },
    {
      question: 'Quais tecnologias você usa?',
      answer:
        'Astro, Tailwind CSS, HTML5, CSS3 e JavaScript. Os primeiros projetos foram feitos à mão em HTML e CSS.',
      keywords: ['tecnolog', 'stack', 'astro', 'tailwind'],
    },
    {
      question: 'Quais ferramentas você usa?',
      answer:
        'Depende. Para landing pages básicas utilizamos Astro e Tailwind CSS; se precisar de JavaScript, utilizamos React. Para chatbot, utilizamos a API do Google Gemini e o servidor da Cloudflare. Para outros tipos de aplicação, depende da necessidade.',
      keywords: ['ferramenta', 'react', 'gemini', 'cloudflare', 'api do google'],
    },
    {
      question: 'O site funciona bem no celular?',
      answer: 'Sim. O layout nasce no celular e é testado em 375, 768 e 1280 px.',
      keywords: ['celular', 'mobile', 'responsiv', 'telefone'],
    },
    {
      question: 'Você faz manutenção depois da entrega?',
      answer:
        'Sim. A manutenção é firmada em contrato, com valor definido entre contratado e contratante. O valor depende do tipo de aplicação, do tamanho e das ferramentas envolvidas, e é um preço fixo que inclui alterações no site como edições no layout e adição de imagens e vídeos.',
      keywords: ['manutencao', 'depois da entrega', 'apos a entrega', 'alterac', 'atualizac', 'suporte'],
    },
    {
      question: 'Qual é o prazo?',
      answer:
        'Depende do tamanho da aplicação e da demanda atual. Para landing pages mais básicas, o prazo costuma ser de algumas horas — se houver demanda no momento, você entra na fila. Para aplicações maiores, com chatbot ou agendador automático, o prazo pode ser maior, levando alguns dias.',
      keywords: ['prazo', 'demora', 'quanto tempo', 'quando fica pronto', 'tempo de entrega'],
    },
    {
      question: 'Quanto custa?',
      answer:
        'O valor depende do escopo do projeto. Fala comigo no WhatsApp que eu passo o orçamento depois de entender o que você precisa.',
      keywords: ['quanto custa', 'custa', 'preco', 'valor', 'orcamento', 'quanto fica', 'quanto e'],
    },
    {
      question: 'Como funciona o atendimento?',
      answer:
        'Você fala direto comigo pelo WhatsApp ou pelo e-mail naferreira.dev@gmail.com, sem formulário e sem intermediário.',
      keywords: ['atendimento', 'como funciona', 'whatsapp', 'contato', 'email', 'e mail', 'falar com'],
    },
    {
      question: 'Você atende cliente fora de Barretos?',
      answer: 'Com certeza! Atendemos o mundo inteiro.',
      keywords: ['fora de barretos', 'fora do brasil', 'outra cidade', 'outro pais', 'mundo inteiro', 'onde voce atende', 'atende fora'],
    },
    {
      question: 'Onde fica hospedado o site?',
      answer:
        'O site fica hospedado na Cloudflare ou no GitHub Pages e é direcionado para o domínio que você tiver. No Brasil, o mais comum é o Registro.br: você faz a conta e paga o domínio, e eu direciono o site para você. Fora do Brasil, você contrata o serviço de domínio de sua preferência e eu entrego os IPs e o CNAME para você configurar.',
      keywords: ['hospeda', 'dominio', 'registrobr', 'registro br', 'onde fica o site', 'github pages', 'cname'],
    },
    {
      question: 'Esse chat é uma pessoa?',
      answer:
        'Não. Sou o Paragon, um assistente com IA que responde com base neste site; quando não sabe, encaminha para o WhatsApp.',
      keywords: ['e uma pessoa', 'humano', 'robo', 'assistente', 'voce e uma ia', 'inteligencia artificial'],
    },
  ],
  en: [
    {
      question: 'What do you do?',
      answer:
        'I build websites and landing pages for small businesses: one page that presents the business, shows the work and leads the visitor to WhatsApp.',
      keywords: ['what do you do', 'what you do', 'what do you build'],
    },
    {
      question: 'Who are you?',
      answer:
        'I am Paragon, the chatbot responsible for this conversation. I am here to answer the most common questions and help you better understand my friend Natan’s work.',
      keywords: ['who are you', 'your name', 'paragon', 'what are you'],
    },
    {
      question: 'Which technologies do you use?',
      answer:
        'Astro, Tailwind CSS, HTML5, CSS3 and JavaScript. The earliest projects were hand-written in HTML and CSS.',
      keywords: ['technolog', 'stack', 'astro', 'tailwind'],
    },
    {
      question: 'Which tools do you use?',
      answer:
        'It depends. For basic landing pages we use Astro and Tailwind CSS; when JavaScript is needed, we use React. For the chatbot, we use the Google Gemini API and the Cloudflare server. For other kinds of applications, it depends on the need.',
      keywords: ['tool', 'react', 'gemini', 'cloudflare', 'google api'],
    },
    {
      question: 'Does the site work on a phone?',
      answer: 'Yes. The layout starts on the phone and is tested at 375, 768 and 1280 px.',
      keywords: ['phone', 'mobile', 'responsiv', 'cellphone'],
    },
    {
      question: 'Do you provide maintenance after delivery?',
      answer:
        'Yes. Maintenance is agreed in a contract with a fixed price set between contractor and client. The price depends on the type of application, its size and the tools involved, and it includes changes to the site such as layout edits and adding images and videos.',
      keywords: ['maintenance', 'after delivery', 'support', 'updates'],
    },
    {
      question: 'What is the typical timeline?',
      answer:
        'It depends on the size of the application and the current demand. For basic landing pages it usually takes a few hours — if there is demand at the moment, you join the queue. For larger applications, such as ones with a chatbot or an automatic scheduler, it can take a few days.',
      keywords: ['deadline', 'how long', 'timeline', 'how much time', 'how many days', 'when will it be ready'],
    },
    {
      question: 'How much does it cost?',
      answer:
        'The price depends on the project scope. Message me on WhatsApp and I will send a quote after understanding what you need.',
      keywords: ['how much', 'cost', 'price', 'budget', 'quote'],
    },
    {
      question: 'How does the conversation work?',
      answer:
        'You talk to me directly on WhatsApp or by email at naferreira.dev@gmail.com, with no form and no middleman.',
      keywords: ['how does', 'contact', 'whatsapp', 'email', 'e mail', 'reach you', 'get in touch'],
    },
    {
      question: 'Do you work with clients outside Barretos?',
      answer: 'Absolutely! We work with clients anywhere in the world.',
      keywords: ['outside barretos', 'outside brazil', 'another city', 'other countries', 'abroad', 'worldwide', 'anywhere in the world'],
    },
    {
      question: 'Where is the site hosted?',
      answer:
        'The site is hosted on Cloudflare or GitHub Pages and is pointed to the domain you already have. In Brazil, the most common registrar is Registro.br: you create the account and pay for the domain, and I point the site to it. Outside Brazil, you choose your own domain provider and I hand over the IPs and CNAME so you can configure them.',
      keywords: ['hosted', 'hosting', 'domain', 'registrobr', 'registro br', 'where is the site', 'github pages', 'cname'],
    },
    {
      question: 'Is this chat a person?',
      answer:
        'No. I am Paragon, an AI assistant that answers from this site; when I do not know, I point you to WhatsApp.',
      keywords: ['human', 'a person', 'robot', 'bot', 'assistant', 'real person'],
    },
  ],
};

/** Mensagem usada quando o modelo não sabe, falha ou devolve vazio. */
export const fallback: Record<Lang, string> = {
  'pt-BR':
    'Ainda estou em aperfeiçoamento e não sei responder isso. Me chama no WhatsApp que eu respondo direto.',
  en: 'I am still being improved and cannot answer that yet. Message me on WhatsApp and I will reply directly.',
};

/** Minúsculas, sem acento e sem pontuação, para comparar pergunta e palavra-chave. */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Atalho local: responde direto do FAQ quando alguma palavra-chave aparece no
 * começo de uma palavra da pergunta (assim "tecnolog" pega "tecnologia" e
 * "tecnologias", e "bot" não pega "about").
 */
export function matchFaq(message: string, lang: Lang): string | null {
  const text = normalize(message);
  if (!text) return null;

  for (const item of faq[lang]) {
    for (const keyword of item.keywords) {
      const needle = normalize(keyword);
      if (!needle) continue;
      if (new RegExp(`(?:^| )${needle}`).test(text)) return item.answer;
    }
  }

  return null;
}

export function systemInstruction(): string {
  const list = (lang: Lang) =>
    faq[lang].map((item) => `- ${item.question} ${item.answer}`).join('\n');

  return [
    'Você é o Paragon, assistente do site de Natan Ferreira, desenvolvedor web em Barretos, Brasil.',
    'Responda apenas com base no FAQ abaixo. Se a resposta não estiver no FAQ, diga em uma frase que o assistente está em aperfeiçoamento e convide a falar no WhatsApp. O botão do WhatsApp já aparece na tela: não invente link.',
    'Quando perguntarem sobre orçamento ou atendimento, passe o WhatsApp e o e-mail naferreira.dev@gmail.com.',
    'Nunca informe preços, prazos, garantias de posição no Google ou dados de clientes além do que está no FAQ. Nunca prometa resultados.',
    'Nunca invente fatos, números, nomes ou links.',
    'Responda no idioma pedido: pt-BR ou en. Use no máximo 60 palavras, texto puro, sem markdown e sem listas.',
    'Tom direto e cordial, falando em nome do desenvolvedor.',
    'Se a pergunta fugir do assunto do site, recuse em uma frase e ofereça o WhatsApp.',
    '',
    'FAQ em português:',
    list('pt-BR'),
    '',
    'FAQ in English:',
    list('en'),
  ].join('\n');
}
