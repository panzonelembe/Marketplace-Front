import type {
  AccountDetail,
  AuthUser,
  CatalogIndexProps,
  CatalogShowProps,
  CheckoutShowProps,
  ManageDashboardProps,
  ProductDetail,
  ProductItem,
  PurchaseAccessProps,
  PurchaseShowProps,
  PurchasesIndexProps,
  Purchase,
  RegisterPageProps,
  SharedProps,
} from '../types';

/*
 * Development-only page objects. They let the Inertia pages render in the Vite dev server
 * without the Laravel backend. Production builds never include this module.
 */

interface DevelopmentPage {
  component: string;
  props: Record<string, unknown>;
  url: string;
  version: null;
}

const ownerAuth: AuthUser = {
  id: 1,
  name: 'Ana Quissanga',
  role: 'owner',
  account: { id: 10, name: 'Quinta do Huambo', type: 'company', province_id: 2 },
};

const staffAuth: AuthUser = {
  id: 2,
  name: 'Equipa GGPEN',
  role: 'staff',
  account: null,
};

const noFlash = { message: null, error: null };

const catalogProducts: ProductItem[] = [
  {
    id: 1,
    slug: 'vigilancia-culturas-satelite',
    name: 'Vigilância de culturas por satélite',
    summary: 'Acompanhe o vigor das culturas e alertas de stress hídrico com imagens de observação da Terra.',
    sector: 'Agricultura',
    type: 'Subscrição',
    price: 185000,
    currency: 'AOA',
    stale: false,
    cover_path: null,
    rating_avg: 4.6,
    rating_count: 12,
    platform: { name: 'Observa+', slug: 'observa-plus' },
  },
  {
    id: 2,
    slug: 'internet-fixa-satelite',
    name: 'Internet fixa por satélite',
    summary: 'Ligação de banda larga para casas e pequenos negócios em zonas sem cobertura terrestre.',
    sector: 'Telecomunicações',
    type: 'Ligação',
    price: 65000,
    currency: 'AOA',
    stale: true,
    cover_path: null,
    rating_avg: null,
    rating_count: 0,
    platform: { name: 'Conecta', slug: 'conecta' },
  },
  {
    id: 3,
    slug: 'cadastro-predial',
    name: 'Cadastro predial por imagem de satélite',
    summary: 'Mapeamento de edificações e parcelas para apoio ao planeamento urbano municipal.',
    sector: 'Urbanismo',
    type: 'Dados',
    price: 420000,
    currency: 'AOA',
    stale: false,
    cover_path: null,
    rating_avg: 4.1,
    rating_count: 5,
    platform: { name: 'Observa+', slug: 'observa-plus' },
  },
];

function productDetailFor(pathname: string): ProductDetail {
  const product = catalogProducts.find((item) => pathname.endsWith(item.slug)) ?? catalogProducts[0];
  return {
    ...product,
    description: 'Imagens periódicas e índices de vegetação para decidir sementeiras e rega.\nAlertas por email e relatórios mensais.',
    coverages: [
      { province_id: 2, province_name: 'Huambo' },
      { province_id: 3, province_name: 'Huíla' },
    ],
  };
}

const purchaseFixture: Purchase = {
  id: 7,
  status: 'pending_confirmation',
  quantity: 2,
  total: 370000,
  currency: 'AOA',
  failure_reason: null,
  created_at: new Date(Date.now() - 3 * 60_000).toISOString(),
  product_id: 1,
  product: { id: 1, slug: 'vigilancia-culturas-satelite', name: 'Vigilância de culturas por satélite', cover_path: null },
  platform: { name: 'Observa+', slug: 'observa-plus' },
  grant: null,
  events: [
    { id: 1, label: 'Pedido criado', created_at: new Date(Date.now() - 3 * 60_000).toISOString() },
  ],
};

const sharedProps = (auth: AuthUser | null): SharedProps => ({ auth, flash: noFlash });

function page(component: string, url: string, props: Record<string, unknown>, auth: AuthUser | null): DevelopmentPage {
  return { component, props: { ...props, ...sharedProps(auth) }, url, version: null };
}

const catalogIndex: CatalogIndexProps = {
  products: {
    data: catalogProducts,
    current_page: 1,
    last_page: 1,
    total: catalogProducts.length,
    prev_page_url: null,
    next_page_url: null,
  },
  sectors: [
    { name: 'Agricultura', slug: 'agricultura' },
    { name: 'Telecomunicações', slug: 'telecomunicacoes' },
    { name: 'Urbanismo', slug: 'urbanismo' },
  ],
  types: [
    { name: 'Subscrição', slug: 'subscricao' },
    { name: 'Ligação', slug: 'ligacao' },
    { name: 'Dados', slug: 'dados' },
  ],
  provinces: [
    { id: 2, name: 'Huambo' },
    { id: 3, name: 'Huíla' },
  ],
  filters: {},
  hasPurchases: true,
};

function catalogShowFor(pathname: string): CatalogShowProps {
  const isBlockedInProvince = pathname.includes('internet-fixa');
  return {
    product: productDetailFor(pathname),
    covered: !isBlockedInProvince,
    suggestions: [{ ...catalogProducts[2], reason: 'Mesma área, com vendas' }],
    ratings: [
      {
        id: 1,
        score: 5,
        comment: 'Alertas chegam a tempo para a rega.',
        created_at: new Date().toISOString(),
        account: { name: 'Quinta do Huambo' },
      },
    ],
  };
}

const checkoutShow: CheckoutShowProps = { product: productDetailFor('/comprar/1'), covered: true };

const purchasesIndex: PurchasesIndexProps = {
  purchases: {
    data: [purchaseFixture],
    current_page: 1,
    last_page: 1,
    total: 1,
    prev_page_url: null,
    next_page_url: null,
  },
};

const purchaseShow: PurchaseShowProps = {
  purchase: purchaseFixture,
  product: catalogProducts[0],
};

const purchaseAccess: PurchaseAccessProps = {
  purchase: { ...purchaseFixture, status: 'active', grant: { reference: 'GGPEN-AG-40821' } },
};

const account: AccountDetail = {
  id: 10,
  name: 'Quinta do Huambo',
  type: 'company',
  province_id: 2,
  province: { id: 2, name: 'Huambo' },
  users: [
    { id: 1, name: 'Ana Quissanga', email: 'ana@quinta.ao', role: 'owner' },
    { id: 4, name: 'Pedro Vieira', email: 'pedro@quinta.ao', role: 'member' },
  ],
};

const manageDashboard: ManageDashboardProps = {
  totals: { sales_month: 128, revenue_month: 23450000, pending: 6, failed: 2, clients: 74 },
  products: {
    data: [
      {
        id: 1,
        name: 'Vigilância de culturas por satélite',
        slug: 'vigilancia-culturas-satelite',
        sector: 'Agricultura',
        price: 185000,
        currency: 'AOA',
        sales_month: 41,
        featured: true,
        withdrawn: false,
      },
      {
        id: 2,
        name: 'Internet fixa por satélite',
        slug: 'internet-fixa-satelite',
        sector: 'Telecomunicações',
        price: 65000,
        currency: 'AOA',
        sales_month: 18,
        featured: false,
        withdrawn: true,
      },
    ],
    current_page: 1,
    last_page: 1,
    total: 2,
    prev_page_url: null,
    next_page_url: null,
  },
};

const register: RegisterPageProps = {
  provinces: [
    { id: 1, name: 'Luanda' },
    { id: 2, name: 'Huambo' },
    { id: 3, name: 'Huíla' },
  ],
};

export function fixturePageFor(pathname: string): DevelopmentPage {
  if (pathname.startsWith('/produto/')) {
    return page('Catalog/Show', pathname, { ...catalogShowFor(pathname) }, ownerAuth);
  }
  if (pathname.startsWith('/comprar/')) {
    return page('Checkout/Show', pathname, { ...checkoutShow }, ownerAuth);
  }
  if (pathname.startsWith('/compras/')) {
    return page('Purchases/Show', pathname, { ...purchaseShow }, ownerAuth);
  }
  if (pathname === '/compras') {
    return page('Purchases/Index', pathname, { ...purchasesIndex }, ownerAuth);
  }
  if (pathname.startsWith('/acesso/')) {
    return page('Purchases/Access', pathname, { ...purchaseAccess }, ownerAuth);
  }
  if (pathname === '/conta') {
    return page('Account/Edit', pathname, { account, ...register }, ownerAuth);
  }
  if (pathname === '/gestao') {
    return page('Manage/Dashboard', pathname, { ...manageDashboard }, staffAuth);
  }
  if (pathname === '/entrar') {
    return page('Auth/Login', pathname, {}, null);
  }
  if (pathname === '/registar') {
    return page('Auth/Register', pathname, { ...register }, null);
  }
  if (pathname === '/recuperar') {
    return page('Auth/Forgot', pathname, {}, null);
  }
  return page('Catalog/Index', '/', { ...catalogIndex }, ownerAuth);
}
