/*
 * Dados de exemplo para a demonstração. Os produtos Monitorização de Culturas por Satélite e
 * Internet Satélite para Escolas Rurais são realistas; os restantes são ficticios.
 * Todas as avaliações são marcadas com isExample.
 */
import type {
  AccountSummary,
  KpiMetric,
  ManagedProduct,
  Partner,
  HeroStat,
  Platform,
  Product,
  ProductDetail,
  ProductType,
  Province,
  Purchase,
  RatingDistribution,
  Review,
  SectorSales,
} from './types';

export const PROVINCES: Province[] = [
  { id: 1, name: 'Bengo', code: 'BGO', row: 2, column: 1 },
  { id: 2, name: 'Benguela', code: 'BGU', row: 3, column: 1 },
  { id: 3, name: 'Bié', code: 'BIE', row: 2, column: 4 },
  { id: 4, name: 'Cabinda', code: 'CAB', row: 1, column: 1 },
  { id: 5, name: 'Cuando Cubango', code: 'CCU', row: 3, column: 5 },
  { id: 6, name: 'Cuanza Norte', code: 'CNO', row: 1, column: 4 },
  { id: 7, name: 'Cuanza Sul', code: 'CNS', row: 2, column: 3 },
  { id: 8, name: 'Cunene', code: 'CNN', row: 3, column: 6 },
  { id: 9, name: 'Huambo', code: 'HUA', row: 3, column: 2 },
  { id: 10, name: 'Huíla', code: 'HUI', row: 3, column: 4 },
  { id: 11, name: 'Luanda', code: 'LUA', row: 2, column: 2 },
  { id: 12, name: 'Lunda Norte', code: 'LNO', row: 1, column: 6 },
  { id: 13, name: 'Lunda Sul', code: 'LSU', row: 2, column: 5 },
  { id: 14, name: 'Malanje', code: 'MAL', row: 1, column: 5 },
  { id: 15, name: 'Moxico', code: 'MOX', row: 2, column: 6 },
  { id: 16, name: 'Namibe', code: 'NAM', row: 3, column: 3 },
  { id: 17, name: 'Uíge', code: 'UIG', row: 1, column: 3 },
  { id: 18, name: 'Zaire', code: 'ZAI', row: 1, column: 2 },
];

export const MUNICIPALITIES: Record<number, string[]> = {
  1: ['Dande', 'Bengo'],
  2: ['Benguela', 'Lobito', 'Catumbela'],
  3: ['Kuíto', 'Chitembo'],
  4: ['Cabinda', 'Belize'],
  5: ['Menongue', 'Cuito Cuanavale'],
  6: ['N’dalatando', 'Lucala'],
  7: ['Sumbe', 'Porto Amboim'],
  8: ['Ondjiva', 'Cahama'],
  9: ['Huambo', 'Caála', 'Bailundo'],
  10: ['Lubango', 'Chibia'],
  11: ['Talatona', 'Belas', 'Viana', 'Cacuaco'],
  12: ['Dundo', 'Chitato'],
  13: ['Saurimo', 'Cacolo'],
  14: ['Malanje', 'Cacuso'],
  15: ['Luena', 'Léua'],
  16: ['Namibe', 'Tômbua'],
  17: ['Uíge', 'Negage'],
  18: ['M’banza-Kongo', 'Soyo'],
};

export const PLATFORMS: Platform[] = [
  { slug: 'observa-plus', name: 'Observa+', health: 'ok' },
  { slug: 'conecta', name: 'Conecta', health: 'degraded' },
];

export const PARTNERS: Partner[] = [
  { name: 'Observa+', status: 'live' },
  { name: 'Conecta', status: 'live' },
  { name: 'Terra Viva', status: 'soon' },
  { name: 'AngoSat Dados', status: 'soon' },
];

export const HERO_STATS: HeroStat[] = [
  { id: 'products', label: 'produtos', value: 12 },
  { id: 'provinces', label: 'províncias', value: 18 },
  { id: 'platforms', label: 'plataformas parceiras', value: 2 },
  { id: 'availability', label: 'disponibilidade', value: 99.9, decimals: 1, suffix: '%' },
];

export const SEARCH_PLACEHOLDERS = [
  'Monitorizar culturas agrícolas…',
  'Internet para a minha escola…',
  'Mapear a erosão costeira…',
];

export const PRODUCT_TYPES: ProductType[] = ['Dados', 'Software', 'Conectividade', 'Sensor'];

export const ACCOUNT: AccountSummary = {
  holderName: 'Ana Quissanga',
  provinceId: 11,
  provinceName: 'Luanda',
  municipality: 'Talatona',
};

export const AUTH_TAGLINE = 'Cada parcela, cada escola e cada costa, vistos do espaço.';

function ratingOf(distribution: RatingDistribution): Pick<Product, 'ratingAverage' | 'ratingCount'> {
  const count = distribution.reduce((sum, value) => sum + value, 0);
  if (count === 0) {
    return { ratingAverage: null, ratingCount: 0 };
  }
  const total = distribution.reduce((sum, value, index) => sum + value * (index + 1), 0);
  return { ratingAverage: total / count, ratingCount: count };
}

function example(id: number, author: string, score: number, comment: string, date: string): Review {
  return { id, author, score, comment, date, isExample: true };
}

type ProductSeed = Omit<ProductDetail, 'priceCents' | 'ratingAverage' | 'ratingCount'> & { priceKz: number };

function createDetail({ priceKz, ratingDistribution, ...fields }: ProductSeed): ProductDetail {
  return {
    ...fields,
    ratingDistribution,
    priceCents: priceKz * 100,
    ...ratingOf(ratingDistribution),
  };
}

const PRODUCT_DETAILS: ProductDetail[] = [
  createDetail({
    id: 1,
    slug: 'monitorizacao-culturas-satelite',
    name: 'Monitorização de Culturas por Satélite',
    summary: 'Índices de vigor vegetal e alertas de stress hídrico para cada parcela, entregues no seu telemóvel.',
    description:
      'Imagens de satélite processadas todas as semanas para medir o vigor das culturas, a humidade do solo e o stress hídrico. Os alertas chegam por SMS e email antes de a perda ser visível no campo.',
    sector: 'agricultura',
    type: 'Dados',
    platformSlug: 'observa-plus',
    platformName: 'Observa+',
    priceKz: 185000,
    featured: true,
    isNew: false,
    provinceIds: [9, 10, 2, 14, 11, 3],
    includes: ['Relatório semanal por parcela', 'Alertas de stress hídrico por SMS e email', 'Histórico de imagens dos últimos 24 meses'],
    specs: [
      { label: 'Resolução', value: '10 m por pixel' },
      { label: 'Frequência', value: 'Semanal (média de 5 dias)' },
      { label: 'Índices', value: 'NDVI, NDWI, humidade do solo' },
      { label: 'Área mínima', value: '1 ha' },
    ],
    ratingDistribution: [0, 0, 1, 3, 8],
    reviews: [example(1, 'Cooperativa Agrícola do Huambo', 5, 'Os alertas de rega poupam-nos água todas as semanas.', '2026-03-18')],
  }),
  createDetail({
    id: 2,
    slug: 'internet-satelite-escolas-rurais',
    name: 'Internet Satélite para Escolas Rurais',
    summary: 'Ligação de banda larga partilhada para salas de aula sem rede terrestre, com filtros de conteúdo.',
    description:
      'Ligação por satélite de baixa latência para escolas sem rede fixa ou móvel. Inclui router, painel solar opcional e gestão remota de conteúdos educativos.',
    sector: 'educacao',
    type: 'Conectividade',
    platformSlug: 'conecta',
    platformName: 'Conecta',
    priceKz: 65000,
    featured: false,
    isNew: false,
    provinceIds: [3, 15, 5, 12, 17, 18, 14],
    includes: ['Terminal satélite e router Wi-Fi', 'Gestão remota e filtros de conteúdo', 'Assistência técnica em 48 horas'],
    specs: [
      { label: 'Débito', value: 'Até 20 Mbps partilhados' },
      { label: 'Latência', value: 'Inferior a 600 ms' },
      { label: 'Alimentação', value: '220 V ou painel solar de 300 W' },
      { label: 'Utilizadores', value: 'Até 40 em simultâneo' },
    ],
    ratingDistribution: [0, 0, 0, 0, 0],
    reviews: [],
  }),
  createDetail({
    id: 3,
    slug: 'alerta-erosao-costeira',
    name: 'Alerta de Erosão Costeira',
    summary: 'Monitorização trimestral da linha de costa com alertas de recuo em praias e zonas urbanas.',
    description:
      'Compara a linha de costa a cada trimestre e assinala recuos acima do limiar definido. Os mapas indicam as zonas de risco para decisão municipal.',
    sector: 'ambiente',
    type: 'Dados',
    platformSlug: 'observa-plus',
    platformName: 'Observa+',
    priceKz: 240000,
    featured: true,
    isNew: false,
    provinceIds: [11, 2, 16, 4, 1, 7],
    includes: ['Mapa trimestral da linha de costa', 'Alertas de recuo acima do limiar', 'Relatório técnico para o município'],
    specs: [
      { label: 'Resolução', value: '2,5 m por pixel' },
      { label: 'Frequência', value: 'Trimestral' },
      { label: 'Limiar de alerta', value: '5 m de recuo' },
      { label: 'Formato', value: 'GeoJSON e PDF' },
    ],
    ratingDistribution: [0, 0, 2, 2, 3],
    reviews: [example(2, 'Município do Namibe', 4, 'Mapas de recuo bem localizados para o planeamento da orla.', '2026-02-09')],
  }),
  createDetail({
    id: 4,
    slug: 'mapa-cheias-tempo-real',
    name: 'Mapa de Cheias em Tempo Real',
    summary: 'Extensão de inundação atualizada a cada passagem de satélite, para proteção civil e municípios.',
    description:
      'Detecta água à superfície após cada passagem de satélite e publica a mancha de inundação para as equipas de resposta.',
    sector: 'ambiente',
    type: 'Dados',
    platformSlug: 'observa-plus',
    platformName: 'Observa+',
    priceKz: 130000,
    featured: false,
    isNew: true,
    provinceIds: [1, 11, 6, 14, 18, 17],
    includes: ['Mancha de inundação atualizada', 'Notificação às equipas de resposta', 'Histórico de cheias por bacia'],
    specs: [
      { label: 'Resolução', value: '10 m por pixel' },
      { label: 'Latência', value: 'Menos de 6 horas' },
      { label: 'Cobertura', value: 'Bacias hidrográficas do norte' },
      { label: 'Formato', value: 'WMS e GeoTIFF' },
    ],
    ratingDistribution: [0, 1, 1, 1, 2],
    reviews: [],
  }),
  createDetail({
    id: 5,
    slug: 'rastreio-frotas-activos',
    name: 'Rastreio de Frotas e Activos',
    summary: 'Localização de veículos e equipamentos com alertas de geocerca e relatórios de utilização.',
    description:
      'Localização em tempo quase real para frotas e equipamentos em zonas sem cobertura celular, com alertas quando um activo entra ou sai de uma área definida.',
    sector: 'conectividade',
    type: 'Software',
    platformSlug: 'conecta',
    platformName: 'Conecta',
    priceKz: 95000,
    featured: false,
    isNew: false,
    provinceIds: [1, 2, 7, 9, 10, 11, 14, 16],
    includes: ['Painel de localização em tempo real', 'Alertas de geocerca', 'Relatórios mensais de utilização'],
    specs: [
      { label: 'Intervalo de posição', value: '30 segundos' },
      { label: 'Ligação', value: 'Satélite e GSM' },
      { label: 'Dispositivos', value: 'Até 50 por conta' },
      { label: 'Retenção', value: '12 meses' },
    ],
    ratingDistribution: [1, 1, 2, 2, 3],
    reviews: [example(3, 'Transportes Planalto, Lda.', 5, 'Reduzimos o combustível gasto em 12% no primeiro trimestre.', '2026-03-02')],
  }),
  createDetail({
    id: 6,
    slug: 'qualidade-agua-albufeiras',
    name: 'Qualidade da Água em Albufeiras',
    summary: 'Clorofila, turvação e temperatura medidas por satélite e sensores flutuantes.',
    description:
      'Combina medições de satélite com sensores flutuantes para acompanhar a qualidade da água em albufeiras usadas para abastecimento e rega.',
    sector: 'ambiente',
    type: 'Sensor',
    platformSlug: 'observa-plus',
    platformName: 'Observa+',
    priceKz: 320000,
    featured: false,
    isNew: false,
    provinceIds: [9, 10, 14, 6, 3],
    includes: ['Sensor flutuante com bateria solar', 'Painel de clorofila e turvação', 'Alertas de floração de algas'],
    specs: [
      { label: 'Parâmetros', value: 'Clorofila-a, turvação, temperatura' },
      { label: 'Medição', value: 'Diária' },
      { label: 'Autonomia', value: 'Contínua com painel solar' },
      { label: 'Conectividade', value: 'Satélite (IoT)' },
    ],
    ratingDistribution: [0, 0, 0, 1, 2],
    reviews: [],
  }),
  createDetail({
    id: 7,
    slug: 'inventario-florestal-cabinda',
    name: 'Inventário Florestal de Cabinda',
    summary: 'Cartografia de cobertura florestal e estimativa de biomassa para planos de conservação.',
    description:
      'Mapa da cobertura florestal da província com estimativa de biomassa por talhão, pensado para planos de conservação e licenciamento.',
    sector: 'ambiente',
    type: 'Dados',
    platformSlug: 'observa-plus',
    platformName: 'Observa+',
    priceKz: 510000,
    featured: false,
    isNew: false,
    provinceIds: [4, 12, 13, 17, 18],
    includes: ['Mapa de cobertura florestal', 'Estimativa de biomassa por talhão', 'Relatório de metodologia'],
    specs: [
      { label: 'Resolução', value: '10 m por pixel' },
      { label: 'Atualização', value: 'Anual' },
      { label: 'Unidade mínima', value: '0,5 ha' },
      { label: 'Formato', value: 'Shapefile e PDF' },
    ],
    ratingDistribution: [0, 0, 0, 0, 0],
    reviews: [],
  }),
  createDetail({
    id: 8,
    slug: 'cartografia-urbana-luanda',
    name: 'Cartografia Urbana de Luanda',
    summary: 'Edifícios, arruamentos e parcelas atualizados para planeamento municipal e cadastro predial.',
    description:
      'Extrai edifícios, arruamentos e parcelas de imagens recentes e compara-os com a base cadastral existente, assinalando alterações.',
    sector: 'cidades',
    type: 'Dados',
    platformSlug: 'observa-plus',
    platformName: 'Observa+',
    priceKz: 420000,
    featured: false,
    isNew: false,
    provinceIds: [11, 1, 7],
    includes: ['Base de edifícios e arruamentos', 'Lista de alterações desde o último cadastro', 'Exportação para SIG municipal'],
    specs: [
      { label: 'Resolução', value: '0,5 m por pixel' },
      { label: 'Atualização', value: 'Trimestral' },
      { label: 'Compatibilidade', value: 'QGIS, ArcGIS' },
      { label: 'Formato', value: 'GeoPackage' },
    ],
    ratingDistribution: [0, 0, 1, 2, 2],
    reviews: [],
  }),
  createDetail({
    id: 9,
    slug: 'vigilancia-costa-pesqueira',
    name: 'Vigilância da Costa Pesqueira',
    summary: 'Deteção de embarcações e rotas suspeitas com alertas quase em tempo real para a fiscalização.',
    description:
      'Identifica embarcações por sinais AIS e imagem de radar e assinala rotas que se afastam dos padrões habituais da pesca local.',
    sector: 'pescas',
    type: 'Software',
    platformSlug: 'conecta',
    platformName: 'Conecta',
    priceKz: 275000,
    featured: false,
    isNew: false,
    provinceIds: [2, 16, 4, 11, 1],
    includes: ['Painel de embarcações na zona costeira', 'Alertas de rota anómala', 'Acesso para equipas de fiscalização'],
    specs: [
      { label: 'Fontes', value: 'AIS e radar de satélite' },
      { label: 'Latência', value: 'Menos de 30 minutos' },
      { label: 'Utilizadores', value: 'Até 15 fiscais' },
      { label: 'Retenção', value: '24 meses' },
    ],
    ratingDistribution: [0, 1, 1, 0, 2],
    reviews: [],
  }),
  createDetail({
    id: 10,
    slug: 'consumo-energetico-bairros',
    name: 'Consumo Energético de Bairros',
    summary: 'Painel de consumo por bairro e previsão de picos para o planeamento da distribuição elétrica.',
    description:
      'Agrega dados de contadores e imagem noturna para estimar o consumo por bairro e prever os picos da semana seguinte.',
    sector: 'energia',
    type: 'Software',
    platformSlug: 'conecta',
    platformName: 'Conecta',
    priceKz: 180000,
    featured: false,
    isNew: false,
    provinceIds: [11, 7],
    includes: ['Painel de consumo por bairro', 'Previsão de picos a sete dias', 'Exportação mensal em CSV'],
    specs: [
      { label: 'Fontes', value: 'Contadores e imagem noturna' },
      { label: 'Previsão', value: 'Sete dias' },
      { label: 'Granularidade', value: 'Bairro' },
      { label: 'Acesso', value: 'Web e API' },
    ],
    ratingDistribution: [0, 0, 0, 1, 1],
    reviews: [],
  }),
  createDetail({
    id: 11,
    slug: 'sensor-humidade-solo',
    name: 'Sensor de Humidade do Solo Kwanza',
    summary: 'Sondas de solo ligadas por satélite para rega de precisão em explorações de média dimensão.',
    description:
      'Quatro sondas por hectare medem a humidade a 20 e 40 centímetros de profundidade e enviam os dados para o painel de rega.',
    sector: 'agricultura',
    type: 'Sensor',
    platformSlug: 'observa-plus',
    platformName: 'Observa+',
    priceKz: 89000,
    featured: false,
    isNew: false,
    provinceIds: [9, 10, 7, 14],
    includes: ['Sonda de humidade a duas profundidades', 'Ligação satélite IoT', 'Painel de rega com recomendações'],
    specs: [
      { label: 'Profundidades', value: '20 cm e 40 cm' },
      { label: 'Medição', value: 'A cada 2 horas' },
      { label: 'Alimentação', value: 'Bateria com painel solar' },
      { label: 'Garantia', value: '2 anos' },
    ],
    ratingDistribution: [0, 0, 0, 0, 0],
    reviews: [],
  }),
  createDetail({
    id: 12,
    slug: 'painel-seguranca-fronteiras',
    name: 'Painel de Segurança Fronteiriça',
    summary: 'Imagem de alta resolução e alertas de movimento para vigilância de fronteiras e corredores logísticos.',
    description:
      'Revisita diária das zonas de fronteira com alertas de movimento fora de horário e relatórios para as autoridades competentes.',
    sector: 'seguranca',
    type: 'Dados',
    platformSlug: 'conecta',
    platformName: 'Conecta',
    priceKz: 690000,
    featured: false,
    isNew: false,
    provinceIds: [5, 8, 12, 15, 18],
    includes: ['Revisita diária das zonas definidas', 'Alertas de movimento fora de horário', 'Relatórios para autoridades'],
    specs: [
      { label: 'Resolução', value: '0,8 m por pixel' },
      { label: 'Revisita', value: 'Diária' },
      { label: 'Acesso', value: 'Restrito por credencial' },
      { label: 'Retenção', value: '6 meses' },
    ],
    ratingDistribution: [0, 0, 1, 2, 3],
    reviews: [example(4, 'Serviços Alfandegários Regionais', 4, 'Os alertas fora de horário são o que mais valorizamos.', '2026-01-27')],
  }),
];

function toProduct(detail: ProductDetail): Product {
  const { description, includes, specs, ratingDistribution, reviews, ...product } = detail;
  return product;
}

export const PRODUCTS: Product[] = PRODUCT_DETAILS.map(toProduct);

export function findProductDetail(slug: string): ProductDetail | undefined {
  return PRODUCT_DETAILS.find((detail) => detail.slug === slug);
}

export const POPULAR_PRODUCT_IDS = [1, 3, 5];

export const BOUGHT_TOGETHER_IDS: Record<number, number[]> = {
  1: [6, 11],
  2: [5],
  5: [1],
};

const SALES_MONTH: Record<number, number> = {
  1: 41,
  2: 18,
  3: 12,
  4: 9,
  5: 23,
  6: 5,
  7: 0,
  8: 14,
  9: 11,
  10: 7,
  11: 19,
  12: 4,
};

export const MANAGED_PRODUCTS: ManagedProduct[] = PRODUCTS.map((product) => ({
  id: product.id,
  name: product.name,
  sector: product.sector,
  priceCents: product.priceCents,
  salesMonth: SALES_MONTH[product.id] ?? 0,
  featured: product.featured,
  withdrawn: product.id === 7,
}));

export const PURCHASES: Purchase[] = [
  {
    id: 101,
    productId: 1,
    productName: 'Monitorização de Culturas por Satélite',
    platformName: 'Observa+',
    status: 'pending_confirmation',
    quantity: 2,
    totalCents: 37000000,
    createdAt: '2026-04-11T08:40:00.000Z',
    note: null,
    activationCode: null,
    accessUrl: null,
    activatedAt: null,
  },
  {
    id: 102,
    productId: 2,
    productName: 'Internet Satélite para Escolas Rurais',
    platformName: 'Conecta',
    status: 'active',
    quantity: 1,
    totalCents: 6500000,
    createdAt: '2026-03-02T10:15:00.000Z',
    note: null,
    activationCode: 'GGPEN-CNX-4821',
    accessUrl: 'https://conecta.ggpen.ao/ativar/GGPEN-CNX-4821',
    activatedAt: '2026-03-04T12:00:00.000Z',
  },
  {
    id: 103,
    productId: 4,
    productName: 'Mapa de Cheias em Tempo Real',
    platformName: 'Observa+',
    status: 'refused',
    quantity: 1,
    totalCents: 13000000,
    createdAt: '2026-04-02T14:05:00.000Z',
    note: 'A plataforma recusou o pedido porque a província da conta não está coberta.',
    activationCode: null,
    accessUrl: null,
    activatedAt: null,
  },
  {
    id: 104,
    productId: 5,
    productName: 'Rastreio de Frotas e Activos',
    platformName: 'Conecta',
    status: 'failed',
    quantity: 3,
    totalCents: 28500000,
    createdAt: '2026-04-06T09:00:00.000Z',
    note: 'Não foi possível contactar a plataforma. Pode tentar novamente.',
    activationCode: null,
    accessUrl: null,
    activatedAt: null,
  },
  {
    id: 105,
    productId: 3,
    productName: 'Alerta de Erosão Costeira',
    platformName: 'Observa+',
    status: 'cancelled',
    quantity: 1,
    totalCents: 24000000,
    createdAt: '2026-02-20T16:30:00.000Z',
    note: 'Cancelada pelo titular da conta.',
    activationCode: null,
    accessUrl: null,
    activatedAt: null,
  },
  {
    id: 106,
    productId: 8,
    productName: 'Cartografia Urbana de Luanda',
    platformName: 'Observa+',
    status: 'revoked',
    quantity: 1,
    totalCents: 42000000,
    createdAt: '2026-01-15T11:00:00.000Z',
    note: 'Acesso revogado pela plataforma após auditoria.',
    activationCode: null,
    accessUrl: null,
    activatedAt: null,
  },
  {
    id: 107,
    productId: 1,
    productName: 'Monitorização de Culturas por Satélite',
    platformName: 'Observa+',
    status: 'active',
    quantity: 1,
    totalCents: 18500000,
    createdAt: '2026-03-19T13:20:00.000Z',
    note: null,
    activationCode: 'GGPEN-AGR-7713',
    accessUrl: 'https://observa.ggpen.ao/ativar/GGPEN-AGR-7713',
    activatedAt: '2026-03-21T07:45:00.000Z',
  },
];

export const KPIS: KpiMetric[] = [
  { id: 'sales', label: 'Vendas no mês', value: 128, format: 'number', series: [72, 80, 77, 91, 88, 95, 102, 99, 110, 118, 121, 128] },
  { id: 'revenue', label: 'Receita no mês', value: 2345000000, format: 'currency', series: [1620000000, 1790000000, 1710000000, 1980000000, 1930000000, 2060000000, 2180000000, 2110000000, 2290000000, 2350000000, 2410000000, 2345000000] },
  { id: 'pending', label: 'Pendentes', value: 6, format: 'number', series: [9, 8, 11, 7, 6, 9, 5, 7, 8, 6, 7, 6] },
  { id: 'failed', label: 'Falhadas', value: 2, format: 'number', series: [1, 3, 2, 1, 4, 2, 1, 2, 3, 1, 2, 2] },
];

export const SALES_BY_SECTOR: SectorSales[] = [
  { sector: 'agricultura', value: 64 },
  { sector: 'conectividade', value: 22 },
  { sector: 'pescas', value: 14 },
  { sector: 'ambiente', value: 37 },
  { sector: 'cidades', value: 11 },
  { sector: 'energia', value: 9 },
  { sector: 'educacao', value: 8 },
  { sector: 'seguranca', value: 6 },
];
