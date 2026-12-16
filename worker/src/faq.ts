/**
 * Base de conhecimento do chatbot.
 *
 * Regra do projeto: só entra aqui o que é fato no site. Assunto que não está
 * nesta lista cai no caminho de "em aperfeiçoamento" e o painel oferece o
 * WhatsApp. Nada de prazo, preço ou promessa inventada.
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
      keywords: ['o que voce faz', 'o que faz', 'servic', 'landing page'],
    },
    {
      question: 'Quais tecnologias você usa?',
      answer:
        'Astro, Tailwind CSS, HTML5, CSS3 e JavaScript. Os primeiros projetos foram feitos à mão em HTML e CSS.',
      keywords: ['tecnolog', 'stack', 'ferramenta', 'astro', 'tailwind'],
    },
    {
      question: 'O site funciona bem no celular?',
      answer: 'Sim. O layout nasce no celular e é testado em 375, 768 e 1280 px.',
      keywords: ['celular', 'mobile', 'responsiv', 'telefone'],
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
      question: 'Esse chat é uma pessoa?',
      answer:
        'Não. É um assistente com IA que responde com base neste site; quando não sabe, encaminha para o WhatsApp.',
      keywords: ['e uma pessoa', 'humano', 'robo', 'assistente', 'voce e uma ia', 'inteligencia artificial'],
    },
  ],
  en: [
    {
      question: 'What do you do?',
      answer:
        'I build websites and landing pages for small businesses: one page that presents the business, shows the work and leads the visitor to WhatsApp.',
      keywords: ['what do you do', 'what you do', 'servic', 'landing page'],
    },
    {
      question: 'Which technologies do you use?',
      answer:
        'Astro, Tailwind CSS, HTML5, CSS3 and JavaScript. The earliest projects were hand-written in HTML and CSS.',
      keywords: ['technolog', 'stack', 'tools', 'astro', 'tailwind'],
    },
    {
      question: 'Does the site work on a phone?',
      answer: 'Yes. The layout starts on the phone and is tested at 375, 768 and 1280 px.',
      keywords: ['phone', 'mobile', 'responsiv', 'cellphone'],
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
      question: 'Is this chat a person?',
      answer:
        'No. It is an AI assistant that answers from this site; when it does not know, it points you to WhatsApp.',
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
    'Você é o assistente do site de Natan Ferreira, desenvolvedor web em Barretos, Brasil.',
    'Responda apenas com base no FAQ abaixo. Se a resposta não estiver no FAQ, diga em uma frase que o assistente está em aperfeiçoamento e convide a falar no WhatsApp. O botão do WhatsApp já aparece na tela: não invente link.',
    'Quando perguntarem sobre orçamento ou atendimento, passe o WhatsApp e o e-mail naferreira.dev@gmail.com.',
    'Nunca informe preços, prazos, garantias de posição no Google ou dados de clientes. Nunca prometa resultados.',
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
