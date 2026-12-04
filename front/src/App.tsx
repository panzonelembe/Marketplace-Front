import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import { AppLink } from './components/AppLink';
import { AuroraBackground } from './components/AuroraBackground';
import { buttonStyles } from './components/Button';
import { EmptyState } from './components/EmptyState';
import { Layout } from './components/Layout';
import { LoadingScreen } from './components/LoadingScreen';
import { ScrollBackdrop } from './components/ScrollBackdrop';
import { StarField } from './components/StarField';
import { useToast } from './components/ToastProvider';
import {
  ACCOUNT,
  AUTH_TAGLINE,
  BOUGHT_TOGETHER_IDS,
  HERO_STATS,
  KPIS,
  MANAGED_PRODUCTS,
  MUNICIPALITIES,
  PARTNERS,
  PLATFORMS,
  POPULAR_PRODUCT_IDS,
  PRODUCT_TYPES,
  PRODUCTS,
  PROVINCES,
  PURCHASES,
  SALES_BY_SECTOR,
  SEARCH_PLACEHOLDERS,
  findProductDetail,
} from './mocks';
import { SECTOR_ORDER } from './lib/sectors';
import ManageDashboard from './pages/Manage/Dashboard';
import CatalogIndex from './pages/Catalog/Index';
import CatalogShow from './pages/Catalog/Show';
import PurchasesIndex from './pages/Purchases/Index';
import PurchaseAccess from './pages/Purchases/Access';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import type { BuyOrder, ManagedProduct, Product, Purchase } from './types';

const BOOT_MS = 1000;

type Route =
  | { name: 'catalog' }
  | { name: 'product'; slug: string }
  | { name: 'purchases' }
  | { name: 'access'; purchaseId: number }
  | { name: 'login' }
  | { name: 'register' }
  | { name: 'manage' }
  | { name: 'notFound' };

function resolveRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { name: 'catalog' };
  if (path === '/compras') return { name: 'purchases' };
  if (path === '/entrar') return { name: 'login' };
  if (path === '/registar') return { name: 'register' };
  if (path === '/gestao') return { name: 'manage' };

  const product = /^\/produto\/([a-z0-9-]+)$/.exec(path);
  if (product) return { name: 'product', slug: product[1] };

  const access = /^\/acesso\/(\d+)$/.exec(path);
  if (access) return { name: 'access', purchaseId: Number(access[1]) };

  return { name: 'notFound' };
}

function sectorPeers(product: Product): Product[] {
  return PRODUCTS.filter((item) => item.sector === product.sector && item.id !== product.id).slice(0, 3);
}

function boughtTogether(productId: number): Product[] {
  return (BOUGHT_TOGETHER_IDS[productId] ?? [])
    .map((id) => PRODUCTS.find((item) => item.id === id))
    .filter((item): item is Product => item !== undefined);
}

function nextPurchaseId(purchases: Purchase[]): number {
  return Math.max(...purchases.map((purchase) => purchase.id)) + 1;
}

export function App() {
  const { notify } = useToast();
  const [pathname] = useState(() => window.location.pathname);
  const [booted, setBooted] = useState(false);
  const [purchases, setPurchases] = useState<Purchase[]>(PURCHASES);
  const [managed, setManaged] = useState<ManagedProduct[]>(MANAGED_PRODUCTS);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooted(true), BOOT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const route = resolveRoute(pathname);
  const popularProducts = PRODUCTS.filter((product) => POPULAR_PRODUCT_IDS.includes(product.id));

  function openProduct(slug: string) {
    window.location.assign(`/produto/${slug}`);
  }

  function placeOrder({ productId, quantity }: BuyOrder) {
    const product = PRODUCTS.find((item) => item.id === productId);
    if (!product) return;
    setPurchases((current) => [
      {
        id: nextPurchaseId(current),
        productId,
        productName: product.name,
        platformName: product.platformName,
        status: 'pending_confirmation',
        quantity,
        totalCents: product.priceCents * quantity,
        createdAt: new Date().toISOString(),
        note: null,
        activationCode: null,
        accessUrl: null,
        activatedAt: null,
      },
      ...current,
    ]);
    notify({ title: 'Pedido enviado', description: 'A aguardar confirmação da plataforma.', tone: 'success' });
  }

  function cancelPurchase(purchaseId: number) {
    setPurchases((current) =>
      current.map((purchase) =>
        purchase.id === purchaseId ? { ...purchase, status: 'cancelled', note: 'Cancelada pelo titular da conta.' } : purchase,
      ),
    );
    notify({ title: 'Compra cancelada', tone: 'warning' });
  }

  function notifyWhenCovered() {
    notify({ title: 'Aviso ativado', description: 'Avisamos quando este produto chegar à sua zona.', tone: 'info' });
  }

  function updateManaged(productId: number, patch: Partial<ManagedProduct>) {
    setManaged((current) => current.map((item) => (item.id === productId ? { ...item, ...patch } : item)));
  }

  function demoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    notify({ title: 'Pré-visualização', description: 'O envio real depende do backend Laravel.', tone: 'info' });
  }

  function renderPage() {
    switch (route.name) {
      case 'catalog':
        return (
          <CatalogIndex
            products={PRODUCTS}
            popular={popularProducts}
            sectors={SECTOR_ORDER}
            types={PRODUCT_TYPES}
            provinces={PROVINCES}
            partners={PARTNERS}
            stats={HERO_STATS}
            searchPlaceholders={SEARCH_PLACEHOLDERS}
            account={ACCOUNT}
            onOpenProduct={openProduct}
          />
        );
      case 'product': {
        const product = findProductDetail(route.slug);
        if (!product) return <NotFound />;
        return (
          <CatalogShow
            product={product}
            provinces={PROVINCES}
            account={ACCOUNT}
            sectorPeers={sectorPeers(product)}
            boughtTogether={boughtTogether(product.id)}
            onBuy={placeOrder}
            onNotifyWhenCovered={notifyWhenCovered}
          />
        );
      }
      case 'purchases':
        return <PurchasesIndex purchases={purchases} onCancel={cancelPurchase} />;
      case 'access': {
        const purchase = purchases.find((item) => item.id === route.purchaseId);
        if (!purchase) return <NotFound />;
        return <PurchaseAccess purchase={purchase} accountName={ACCOUNT.holderName} />;
      }
      case 'login':
        return (
          <Login
            action="/entrar"
            tagline={AUTH_TAGLINE}
            registerHref="/registar"
            recoverHref="/entrar"
            onSubmit={demoSubmit}
          />
        );
      case 'register':
        return <Register action="/registar" provinces={PROVINCES} municipalities={MUNICIPALITIES} onSubmit={demoSubmit} />;
      case 'manage':
        return (
          <ManageDashboard
            kpis={KPIS}
            platforms={PLATFORMS}
            products={managed}
            salesBySector={SALES_BY_SECTOR}
            onToggleFeatured={(productId, featured) => {
              updateManaged(productId, { featured });
              notify({ title: featured ? 'Produto em destaque' : 'Destaque removido', tone: 'success' });
            }}
            onWithdraw={(productId) => {
              updateManaged(productId, { withdrawn: true });
              notify({ title: 'Produto retirado da montra', tone: 'warning' });
            }}
            onRestore={(productId) => {
              updateManaged(productId, { withdrawn: false });
              notify({ title: 'Produto reposto na montra', tone: 'success' });
            }}
          />
        );
      case 'notFound':
        return <NotFound />;
    }
  }

  return (
    <>
      <AnimatePresence>{!booted && <LoadingScreen key="loading" />}</AnimatePresence>
      <StarField />
      {route.name === 'catalog' && <ScrollBackdrop />}
      <AuroraBackground />
      <Layout currentPath={pathname} account={ACCOUNT}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
          {renderPage()}
        </motion.div>
      </Layout>
    </>
  );
}

function NotFound() {
  return (
    <EmptyState title="Página não encontrada" description="O endereço que procura não existe ou foi movido.">
      <AppLink href="/" className={buttonStyles()}>
        Voltar ao catálogo
      </AppLink>
    </EmptyState>
  );
}
