export type TimelineEra = 'all' | '1989-2000' | '2005-2021' | '2020-2025';

export interface TimelineItem {
  id: string;
  year: string;
  era: Exclude<TimelineEra, 'all'>;
  title: string;
  summary: string;
  detail: string;
  location: string;
  linkedPhotoId?: string;
}

export interface PracticeArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  highlights: string[];
  scopeLabel: string;
  linkedPhotoId: string;
}

export type EngagementCategory = 'ceremonies' | 'resident' | 'ambassador';

export interface EngagementItem {
  id: string;
  name: string;
  context: string;
  category: EngagementCategory;
}

export type GalleryCategory = 'all' | 'protocolo' | 'galas' | 'televisao';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  event: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  year: string;
  featured?: boolean;
  objectPosition?: string;
}

export type InstitutionGroup = 'all' | 'estado' | 'corporativo';

export interface InstitutionLogo {
  id: string;
  name: string;
  src: string;
  group: Exclude<InstitutionGroup, 'all'>;
}

export const HERO_METRICS = [
  {
    value: '37',
    unit: 'Anos',
    label: 'Carreira ininterrupta na televisão e em palco',
  },
  {
    value: '16',
    unit: 'Anos',
    label: 'Em directo no programa Janela Aberta (TPA)',
  },
  {
    value: '15',
    unit: 'Edições',
    label: 'Carnaval de Angola conduzido em directo',
  },
  {
    value: '2025',
    unit: 'Condecoração',
    label: 'Medalha dos 50 Anos da Independência Nacional',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: '1989',
    year: '1989',
    era: '1989-2000',
    title: 'Entrada na TPA-Huíla e apresentação do magazine Pôr do Sol',
    summary: 'Início da carreira televisiva na Televisão Pública de Angola, na província da Huíla.',
    detail:
      'Natural do Namibe, Sérgio Nelson Rodrigues estreia-se na TPA-Huíla à frente do magazine cultural e informativo Pôr do Sol, firmando uma dicção rigorosa e presença serena frente às câmaras.',
    location: 'Huíla · TPA',
  },
  {
    id: '1990-2000',
    year: '1990–2000',
    era: '1989-2000',
    title: 'Programa televisivo Nós e a Noite, líder de audiências durante 10 anos',
    summary: 'Uma década de liderança absoluta no entretenimento televisivo angolano.',
    detail:
      'Durante dez temporadas consecutivas, o formato tornou-se referência nacional de entrevistas, música e espectáculo ao vivo, consolidando Sérgio Rodrigues como um dos rostos mais queridos do país.',
    location: 'Huíla · TPA',
  },
  {
    id: '1995',
    year: '1995',
    era: '1989-2000',
    title: 'Prémio TPA 20 Anos — Melhor Apresentador de Entretenimento e Melhor Programa',
    summary: 'Duplo reconhecimento institucional pela excelência em emissão e condução televisiva.',
    detail:
      'Distinguido nas comemorações dos 20 anos da Televisão Pública de Angola nas categorias de Melhor Apresentador de Entretenimento e Melhor Programa com Nós e a Noite.',
    location: 'Luanda · Prémio Nacional',
  },
  {
    id: '2005-2021',
    year: '2005–2021',
    era: '2005-2021',
    title: 'Apresentador, 16 anos em directo no programa televisivo Janela Aberta',
    summary: 'Longevidade rara na condução diária em directo com proximidade ao público.',
    detail:
      'Ao longo de dezasseis anos de emissões em directo, conduziu debates de sociedade, cultura, actualidade e serviço público com rigor editorial e empatia.',
    location: 'Luanda · Canal 1 TPA',
    linkedPhotoId: 'tv-emissao',
  },
  {
    id: '2020',
    year: '2020',
    era: '2020-2025',
    title: 'Director Geral de Conteúdos do Canal 1 da TPA',
    summary: 'Liderança editorial e definição estratégica da grelha de programação.',
    detail:
      'Assumiu a direcção geral de conteúdos do principal canal público de televisão, articulando equipas criativas, jornalismo, entretenimento e grandes transmissões nacionais.',
    location: 'Luanda · Direcção Editorial',
  },
  {
    id: '2022',
    year: '2022',
    era: '2020-2025',
    title: 'Criador do programa televisivo Hora da Sorte',
    summary: 'Concepção integral e direcção de formato original de televisão.',
    detail:
      'Projectou o conceito, a dinâmica de palco e o ritmo televisivo do formato Hora da Sorte, unindo produção de conteúdos e entretenimento de grande alcance.',
    location: 'Luanda · Criação Original',
  },
  {
    id: '2024',
    year: '2024',
    era: '2020-2025',
    title: 'Formação e intercâmbio em Criação e Produção de Conteúdos na TVI e na RTP',
    summary: 'Intercâmbio internacional com operadores de televisão em Portugal.',
    detail:
      'Imersão técnica e editorial nos estúdios da TVI e da RTP em Lisboa, trocando metodologias de produção em directo, realização e formatos de entretenimento.',
    location: 'Lisboa, Portugal · TVI & RTP',
  },
  {
    id: '2025',
    year: '2025',
    era: '2020-2025',
    title: 'Medalha Comemorativa dos 50 Anos da Independência Nacional, Classe Paz e Desenvolvimento',
    summary: 'Condecoração atribuída por Sua Excelência o Presidente da República, João Manuel Gonçalves Lourenço.',
    detail:
      'Reconhecimento máximo de Estado pelo contributo de quase quatro décadas à comunicação social, à cultura nacional e à representação institucional de Angola.',
    location: 'Palácio Presidencial · Luanda',
    linkedPhotoId: 'medal-50-anos',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'apresentador',
    index: '01',
    title: 'Apresentador de Televisão',
    summary: '37 anos em directo na TPA: talk shows, entretenimento, galas e 15 edições do Carnaval.',
    scopeLabel: 'Televisão Nacional & Grandes Directos',
    highlights: [
      'Condução em directo de magazines, talk shows e programas de grande audiência nacional',
      '15 edições do Carnaval de Angola apresentadas em transmissão televisiva',
      'Domínio de ritmo de emissão, improviso controlado e entrevista institucional',
    ],
    linkedPhotoId: 'tv-emissao',
  },
  {
    id: 'mestre-cerimonias',
    index: '02',
    title: 'Mestre de Cerimónias',
    summary: 'Cerimónias oficiais, institucionais e protocolares dos principais eventos do país.',
    scopeLabel: 'Protocolo de Estado & Diplomacia',
    highlights: [
      'Condução protocolar de visitas de Estado, fóruns internacionais e cimeiras ministeriais',
      'Oratória solene adaptada a corpo diplomático, entidades governamentais e sector empresarial',
      'Rigor absoluto em precedências oficiais, guiões bilingues e alinhamento de palco',
    ],
    linkedPhotoId: 'bienal-luanda',
  },
  {
    id: 'criador',
    index: '03',
    title: 'Criador de Programas Televisivos',
    summary: 'Criação e coordenação de conteúdos e formatos televisivos, como o Hora da Sorte.',
    scopeLabel: 'Direcção Editorial & Formatos Originais',
    highlights: [
      'Concepção de formatos originais da ideia inicial ao alinhamento de estúdio',
      'Experiência como Director Geral de Conteúdos do Canal 1 da TPA',
      'Intercâmbio de criação e produção televisiva com a TVI e a RTP em Portugal',
    ],
    linkedPhotoId: 'angola-brasil',
  },
  {
    id: 'formador',
    index: '04',
    title: 'Formador',
    summary: 'Palestras e formação em Técnicas de Locução e Apresentação para TV, em Luanda, Huíla e Benguela.',
    scopeLabel: 'Academia, Oratória & Comunicação',
    highlights: [
      'Workshops intensivos de dicção, colocação de voz, postura em câmara e teleprompter',
      'Formação presencial ministrada em Luanda, Huíla e Benguela para novas gerações',
      'Mentoria executiva para porta-vozes institucionais e apresentadores de eventos',
    ],
    linkedPhotoId: 'unic-graduacao',
  },
];

export const ENGAGEMENT_TABS: {
  id: EngagementCategory;
  label: string;
  description: string;
  spotlightPhoto: string;
  spotlightTitle: string;
  spotlightCaption: string;
}[] = [
  {
    id: 'ceremonies',
    label: 'Mestre de Cerimónias',
    description:
      'Mestre de cerimónias e apresentador dos principais eventos realizados no país, maioritariamente de carácter institucional.',
    spotlightPhoto: '/src/assets/images/bienal_luanda_enhanced_1796660135689.jpg',
    spotlightTitle: '4.ª Bienal de Luanda',
    spotlightCaption: 'Fórum Pan-Africano para a Cultura de Paz e Não-Violência (2.ª edição consecutiva)',
  },
  {
    id: 'resident',
    label: 'Apresentador Residente',
    description:
      'Presença recorrente na condução artística e institucional das galas e festivais de maior prestígio em Angola.',
    spotlightPhoto: '/src/assets/images/miss_angola_enhanced_1796660249252.jpg',
    spotlightTitle: 'Miss Angola Universo',
    spotlightCaption: 'Apresentador residente da gala nacional e de grandes espectáculos culturais',
  },
  {
    id: 'ambassador',
    label: 'Embaixador de Marca',
    description:
      'Associação de imagem baseada em credibilidade pública, longevidade profissional e confiança institucional.',
    spotlightPhoto: '/assets/portfolio/ensa-ambassador.jpg',
    spotlightTitle: 'Campanha Institucional ENSA',
    spotlightCaption: 'Rosto oficial das campanhas da maior seguradora de Angola',
  },
];

export const ENGAGEMENT_ITEMS: EngagementItem[] = [
  // Cerimónias Institucionais
  { id: 'c1', name: 'Ministério das Pescas', context: 'Cerimónias oficiais e fóruns sectoriais', category: 'ceremonies' },
  { id: 'c2', name: 'Ministério dos Transportes', context: 'Inaugurações e conferências institucionais', category: 'ceremonies' },
  { id: 'c3', name: 'Ministério do Comércio', context: 'Fóruns económicos e encontros bilaterais', category: 'ceremonies' },
  { id: 'c4', name: 'ENSA, a maior seguradora do país', context: 'Galas corporativas e lançamentos estratégicos', category: 'ceremonies' },
  { id: 'c5', name: 'Fundação Ngana Nzenza', context: 'Cerimónias sociais e eventos filantrópicos', category: 'ceremonies' },
  { id: 'c6', name: 'Bienal de Luanda (2.ª edição consecutiva)', context: 'Fórum Pan-Africano para a Cultura de Paz', category: 'ceremonies' },
  { id: 'c7', name: 'Visita oficial do Presidente Lula da Silva a Angola', context: 'Protocolo bilateral Angola–Brasil em Luanda', category: 'ceremonies' },

  // Apresentador Residente
  { id: 'r1', name: 'Miss Angola', context: 'Gala nacional de eleição e transmissão em directo', category: 'resident' },
  { id: 'r2', name: 'Prémios Tigra (Refriango)', context: 'Cerimónia de premiação cultural e musical', category: 'resident' },
  { id: 'r3', name: 'Gala das 100 Mulheres Mais Influentes em Angola', context: 'Reconhecimento anual de liderança feminina', category: 'resident' },
  { id: 'r4', name: 'Festival Internacional de Jazz', context: 'Apresentação de palco e programação artística', category: 'resident' },
  { id: 'r5', name: 'Gala das Festas da Nossa Senhora do Monte (Huíla)', context: 'Celebridade cultural e tradição da província da Huíla', category: 'resident' },

  // Embaixador de Marca
  { id: 'a1', name: 'ENSA', context: 'Seguros de Angola · Campanhas nacionais de saúde e confiança', category: 'ambassador' },
  { id: 'a2', name: 'Centro Óptico', context: 'Embaixador institucional de marca', category: 'ambassador' },
  { id: 'a3', name: 'Grupo Boavida', context: 'Representação institucional e eventos corporativos', category: 'ambassador' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'medal-50-anos',
    src: '/assets/portfolio/medal-50-anos.jpg',
    title: 'Medalha dos 50 Anos da Independência Nacional',
    event: 'Condecoração Presidencial — Classe Paz e Desenvolvimento',
    category: 'protocolo',
    categoryLabel: 'Protocolo & Estado',
    year: '2025',
    featured: true,
    objectPosition: 'object-top',
  },
  {
    id: 'bienal-luanda',
    src: '/src/assets/images/bienal_luanda_enhanced_1796660135689.jpg',
    title: '4.ª Bienal de Luanda — Fórum Pan-Africano',
    event: 'Condução oficial pela 2.ª edição consecutiva · Paz, Água e África',
    category: 'protocolo',
    categoryLabel: 'Protocolo & Estado',
    year: '2025',
    objectPosition: 'object-top',
  },
  {
    id: 'miss-angola',
    src: '/src/assets/images/miss_angola_enhanced_1796660249252.jpg',
    title: 'Gala Miss Angola Universo',
    event: 'Apresentador Residente em transmissão nacional',
    category: 'galas',
    categoryLabel: 'Galas & Cultura',
    year: 'Gala Nacional',
    objectPosition: 'object-top',
  },
  {
    id: 'angola-brasil',
    src: '/src/assets/images/angola_brasil_enhanced_1796660249150.jpg',
    title: 'Fórum Empresarial Angola – Brasil',
    event: 'PRODESI · ApexBrasil · Protocolo económico bilateral',
    category: 'protocolo',
    categoryLabel: 'Protocolo & Estado',
    year: 'Luanda',
    objectPosition: 'object-top',
  },
  {
    id: 'nova-garra',
    src: '/src/assets/images/nova_garra_enhanced_1796660248977.jpg',
    title: 'Gala Prémios Nova Garra',
    event: 'Apresentação de cerimónia de premiação em grande palco',
    category: 'galas',
    categoryLabel: 'Galas & Cultura',
    year: 'Gala Anual',
    objectPosition: 'object-top',
  },
  {
    id: 'medal-imposicao',
    src: '/assets/portfolio/medal-imposicao.jpg',
    title: 'Imposição da Medalha Comemorativa',
    event: 'Cerimónia solene com Sua Excelência o Presidente da República',
    category: 'protocolo',
    categoryLabel: 'Protocolo & Estado',
    year: '2025',
    objectPosition: 'object-top',
  },
  {
    id: 'ccsn-namibe',
    src: '/src/assets/images/ccsn_namibe_enhanced_1796660248821.jpg',
    title: 'Congresso de Ciências da Saúde do Namibe',
    event: 'Mestre de cerimónias em encontro científico na sua terra natal',
    category: 'protocolo',
    categoryLabel: 'Protocolo & Estado',
    year: 'Namibe',
    objectPosition: 'object-top',
  },
  {
    id: 'unic-graduacao',
    src: '/assets/portfolio/stage-unic-graduacao.jpg',
    title: 'Cerimónia de Graduação — UNIC',
    event: 'Universidade Internacional do Cuanza · Solenidade académica',
    category: 'televisao',
    categoryLabel: 'Televisão & Fóruns',
    year: 'Cuanza',
    objectPosition: 'object-top',
  },
  {
    id: 'cultural-namibe',
    src: '/assets/portfolio/stage-cultural-namibe.jpg',
    title: 'Encontro Cultural em Traje Tradicional',
    event: 'Condução de palco ao ar livre valorizando a identidade cultural angolana',
    category: 'galas',
    categoryLabel: 'Galas & Cultura',
    year: 'Cultura',
    objectPosition: 'object-top',
  },
  {
    id: 'gala-palco',
    src: '/assets/portfolio/stage-gala-palco.jpg',
    title: 'Condução em Dupla de Gala Institucional',
    event: 'Cerimónia de entrega de distinções em directo',
    category: 'galas',
    categoryLabel: 'Galas & Cultura',
    year: 'Luanda',
    objectPosition: 'object-top',
  },
  {
    id: 'tv-emissao',
    src: '/src/assets/images/tv_emissao_enhanced_1796660249404.jpg',
    title: 'Emissão Especial em Directo',
    event: 'Estúdio televisivo · 37 anos de comunicação diante das câmaras',
    category: 'televisao',
    categoryLabel: 'Televisão & Fóruns',
    year: 'Televisão',
    objectPosition: 'object-top',
  },
];

export const INSTITUTIONS: InstitutionLogo[] = [
  { id: 'ensa', name: 'ENSA', src: '/assets/portfolio/logo-ensa.jpg', group: 'corporativo' },
  { id: 'centro-optico', name: 'Centro Óptico', src: '/assets/portfolio/logo-centro-optico.jpg', group: 'corporativo' },
  { id: 'grupo-boavida', name: 'Grupo Boavida', src: '/assets/portfolio/logo-grupo-boavida.jpg', group: 'corporativo' },
  { id: 'pescas', name: 'Ministério das Pescas e Recursos Marinhos', src: '/assets/portfolio/logo-ministerio-pescas.jpg', group: 'estado' },
  { id: 'transportes', name: 'Ministério dos Transportes', src: '/assets/portfolio/logo-ministerio-transportes.jpg', group: 'estado' },
  { id: 'comercio', name: 'Ministério da Indústria e Comércio', src: '/assets/portfolio/logo-ministerio-comercio.jpg', group: 'estado' },
  { id: 'refriango', name: 'Refriango', src: '/assets/portfolio/logo-refriango.jpg', group: 'corporativo' },
  { id: 'miss-angola-logo', name: 'Miss Angola', src: '/assets/portfolio/logo-miss-angola.jpg', group: 'corporativo' },
  { id: 'tpa', name: 'TPA', src: '/assets/portfolio/logo-tpa.jpg', group: 'estado' },
  { id: 'grupo-caetano', name: 'Grupo Caetano', src: '/assets/portfolio/logo-grupo-caetano.jpg', group: 'corporativo' },
  { id: 'sinse', name: 'SINSE', src: '/assets/portfolio/logo-sinse.jpg', group: 'estado' },
  { id: 'embaixada-espanha', name: 'Embaixada de Espanha', src: '/assets/portfolio/logo-embaixada-espanha.jpg', group: 'estado' },
  { id: 'jetour', name: 'Jetour Angola', src: '/assets/portfolio/logo-jetour.jpg', group: 'corporativo' },
  { id: 'justica', name: 'Ministério da Justiça e dos Direitos Humanos', src: '/assets/portfolio/logo-ministerio-justica.jpg', group: 'estado' },
];

export const CONTACT_INFO = {
  name: 'Sérgio Rodrigues',
  phoneDisplay: '+244923556725',
  phoneHref: 'tel:+244923556725',
  email: 'senero008@gmail.com',
  instagramHandle: '@sergiorodrigues400',
  instagramUrl: 'https://www.instagram.com/sergiorodrigues400/',
  location: 'Luanda, Angola',
};
