/**
 * Configuração com placeholders explícitos.
 * Troque os valores marcados como PLACEHOLDER antes de publicar.
 */
export const base = import.meta.env.BASE_URL;

/** Monta caminho respeitando o base configurado no Astro (hoje '/'). */
export const link = (path: string) => `${base.replace(/\/$/, '')}${path}`;

export const contact = {
  whatsapp: '5517988362839',
  email: 'naferreira.dev@gmail.com',
  workana: 'https://www.workana.com/freelancer/147fec7856ff7e9a70fc7f3f2cc11895',
};

/** Dados públicos do responsável pelo site (usados na política e nos dados estruturados). */
export const owner = {
  name: 'Natan Borges Ferreira',
  brand: 'naferreira',
  city: 'Barretos',
  region: 'SP',
  country: 'BR',
};

/** ID de publicador do Google AdSense desta conta. */
export const adsenseClient = 'ca-pub-7389204852523305';

export const whatsappHref = (message: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;

/**
 * Endpoint do Worker de chat (Cloudflare).
 * Se ficar vazio, o painel avisa que o assistente está em aperfeiçoamento e
 * oferece o WhatsApp.
 */
export const chatEndpoint = 'https://naferreira-chat.naferreira-chat.workers.dev/chat';

/** Mesmo Worker, rota que devolve o país do visitante (BR, PT, US...). */
export const geoEndpoint = chatEndpoint ? chatEndpoint.replace(/\/chat$/, '/geo') : '';

/** Relatório público do PageSpeed Insights do projeto Ramos Country (desktop). */
export const pageSpeedReport =
  'https://pagespeed.web.dev/analysis/https-ramoscountry-com-br/pv7rf940xbypeg2w3i9ghr?form_factor=desktop';
