import type { ImageMetadata } from 'astro';
import angelsThumb from '../images/angels_hostels_thumbnail.png';
import aprenserThumb from '../images/aprenser_thumbnail.png';
import clinicaThumb from '../images/clinica_aurora_thumbnail.png';
import modaOraThumb from '../images/moda_ora_thumbnail.png';
import oldschoolThumb from '../images/oldschool_barbershop_thumbnail.jpeg';
import priceCardThumb from '../images/pricecards_thumbnail.png';
import ramosThumb from '../images/ramos_country_thumbnail.png';
import serDigitalThumb from '../images/ser_digital_thumbnail.png';

export type Category = 'real' | 'demo';

export interface Project {
  id: string;
  name: string;
  category: Category;
  client?: string;
  desc: { pt: string; en: string };
  /** Texto alternativo da imagem ou da moldura. Obrigatório: build falha sem ele. */
  alt: { pt: string; en: string };
  /** Captura ou marca real do projeto. Sem imagem, a moldura reservada aparece. */
  image?: ImageMetadata;
  /** `contain` para marcas e logos, `cover` para capturas de tela. */
  imageFit?: 'cover' | 'contain';
  /** Verificado no HTML publicado de cada site. */
  tech: string[];
  /** Ano de publicação; sem ele o cartão não reserva espaço. */
  year?: number;
  link: string;
  credit?: string;
}

/** Ordem: do mais novo para o mais antigo. */
export const projects: Project[] = [
  {
    id: 'ramos-country',
    name: 'Ramos Country',
    category: 'real',
    client: 'Matheus Ramos',
    desc: {
      pt: 'Vitrine de vendas country: catálogo de produtos e contato direto com a loja.',
      en: 'Country retail showcase: product catalogue and direct contact with the shop.',
    },
    alt: {
      pt: 'Logo do Ramos Country',
      en: 'Ramos Country logo',
    },
    image: ramosThumb,
    imageFit: 'contain',
    tech: ['Astro', 'CSS'],
    year: 2026,
    link: 'https://ramoscountry.com.br',
  },
  {
    id: 'oldschool-barbershop',
    name: 'OldSchool Barbershop',
    category: 'real',
    client: 'Daniel Freitas',
    desc: {
      pt: 'Barbearia em Barretos com rock, mesa de bilhar, fliperama e cerveja gelada.',
      en: 'A barbershop in Barretos with rock, pool, arcade and cold beer.',
    },
    alt: {
      pt: 'Logo da OldSchool Barbershop',
      en: 'OldSchool Barbershop logo',
    },
    image: oldschoolThumb,
    imageFit: 'contain',
    tech: ['Astro', 'CSS'],
    year: 2026,
    link: 'https://naferreira.github.io/oldschool-barbershop/',
  },
  {
    id: 'clinica-aurora',
    name: 'Clínica Odontológica Aurora',
    category: 'demo',
    desc: {
      pt: 'Landing-page para clínica odontológica, feita como demonstração.',
      en: 'Landing page for a dental clinic, built as a demo.',
    },
    alt: {
      pt: 'Capa da demonstração Clínica Aurora',
      en: 'Cover of the Clínica Aurora demo',
    },
    image: clinicaThumb,
    imageFit: 'cover',
    tech: ['Astro', 'CSS'],
    year: 2026,
    link: 'https://naferreira.github.io/clinica_aurora/',
  },
  {
    id: 'oldschool-v2',
    name: 'OldSchool Barbershop v2',
    category: 'demo',
    desc: {
      pt: 'Nova versão visual da barbearia, ainda em demonstração.',
      en: 'A new visual version of the barbershop, still a demo.',
    },
    alt: {
      pt: 'Logo da OldSchool Barbershop',
      en: 'OldSchool Barbershop logo',
    },
    image: oldschoolThumb,
    imageFit: 'contain',
    tech: ['Astro', 'CSS'],
    year: 2026,
    link: 'https://naferreira.github.io/oldschool-barbershop_v2/',
  },
  {
    id: 'ser-digital',
    name: 'Ser Digital',
    category: 'demo',
    desc: {
      pt: 'Site para serviços digitais, feito como demonstração.',
      en: 'Website for digital services, built as a demo.',
    },
    alt: {
      pt: 'Capa da demonstração Ser Digital',
      en: 'Cover of the Ser Digital demo',
    },
    image: serDigitalThumb,
    tech: ['HTML5', 'CSS3'],
    year: 2023,
    link: 'https://naferreira.github.io/SerDigital/',
  },
  {
    id: 'angels-hostels',
    name: 'Angels Hostels',
    category: 'demo',
    desc: {
      pt: 'Página para hospedagem, com apresentação do espaço e contato.',
      en: 'Page for a hostel, presenting the space and contact.',
    },
    alt: {
      pt: 'Capa da demonstração Angels Hostels',
      en: 'Cover of the Angels Hostels demo',
    },
    image: angelsThumb,
    tech: ['HTML5', 'CSS3'],
    year: 2023,
    link: 'https://naferreira.github.io/Projeto_AngelsHotels/',
  },
  {
    id: 'price-card',
    name: 'PriceCard',
    category: 'demo',
    desc: {
      pt: 'Demonstração de página com cartões de planos e preços.',
      en: 'Demo page with pricing plan cards.',
    },
    alt: {
      pt: 'Capa da demonstração PriceCard',
      en: 'Cover of the PriceCard demo',
    },
    image: priceCardThumb,
    tech: ['HTML5', 'CSS3'],
    year: 2023,
    link: 'https://naferreira.github.io/projetoPrice_Cards/',
  },
  {
    id: 'aprenser',
    name: 'Projeto Aprenser',
    category: 'demo',
    desc: {
      pt: 'Projeto de curso de web design, com layout original de Serliv.',
      en: 'Web design course project, with an original layout by Serliv.',
    },
    alt: {
      pt: 'Capa do projeto Aprenser',
      en: 'Cover of the Aprenser project',
    },
    image: aprenserThumb,
    tech: ['HTML5', 'CSS3'],
    year: 2023,
    link: 'https://naferreira.github.io/ProjetoAprenser/',
    credit: 'Serliv',
  },
  {
    id: 'moda-ora',
    name: 'Projeto Moda Ora',
    category: 'demo',
    desc: {
      pt: 'Projeto de curso sobre uma marca de moda.',
      en: 'Course project about a fashion brand.',
    },
    alt: {
      pt: 'Capa do projeto Moda Ora',
      en: 'Cover of the Moda Ora project',
    },
    image: modaOraThumb,
    tech: ['HTML5', 'CSS3'],
    year: 2023,
    link: 'https://naferreira.github.io/ProjetoModaOra/',
  },
];
