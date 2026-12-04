import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AppLink } from '../../components/AppLink';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { FilterBar, type ViewMode } from '../../components/FilterBar';
import { FilterSheet } from '../../components/FilterSheet';
import { Marquee } from '../../components/Marquee';
import { OrbitHero } from '../../components/OrbitHero';
import { ProductCard } from '../../components/ProductCard';
import { ProductCardSkeleton } from '../../components/Skeleton';
import { ProgressSteps } from '../../components/ProgressSteps';
import { SearchCommand } from '../../components/SearchCommand';
import { StatCounter } from '../../components/StatCounter';
import { cx } from '../../lib/classNames';
import { DEFAULT_FILTERS, filterProducts, type CatalogFilterState } from '../../lib/catalogFilters';
import { SECTORS } from '../../lib/sectors';
import type { CatalogIndexProps, SectorId } from '../../types';

const FILTER_LOADING_MS = 700;

const HOW_IT_WORKS = [
  { title: 'Escolha', description: 'Pesquise por necessidade, sector ou província e compare avaliações.' },
  { title: 'Confirmamos a cobertura', description: 'Verificamos se a solução chega à localização da sua conta.' },
  { title: 'A plataforma ativa', description: 'A plataforma parceira confirma o pedido e liberta o acesso.' },
];

export default function CatalogIndex({
  products,
  popular,
  sectors,
  types,
  provinces,
  partners,
  stats,
  searchPlaceholders,
  account,
  onOpenProduct,
}: CatalogIndexProps) {
  const [filters, setFilters] = useState<CatalogFilterState>(DEFAULT_FILTERS);
  const [view, setView] = useState<ViewMode>('grid');
  const [loading, setLoading] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [popularVisible, setPopularVisible] = useState(true);
  const loadingTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(loadingTimer.current), []);

  const accountProvinceId = account?.provinceId ?? null;
  const results = useMemo(() => filterProducts(products, filters), [products, filters]);
  const searchMatches = useMemo(
    () => filterProducts(products, { ...DEFAULT_FILTERS, query: filters.query }),
    [products, filters.query],
  );
  const popularItems = popularVisible ? popular : [];

  function updateFilters(patch: Partial<CatalogFilterState>) {
    setFilters((current) => ({ ...current, ...patch }));
    if ('query' in patch) return;
    setLoading(true);
    window.clearTimeout(loadingTimer.current);
    loadingTimer.current = window.setTimeout(() => setLoading(false), FILTER_LOADING_MS);
  }

  function scrollToCatalog() {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function chooseSector(sector: SectorId) {
    updateFilters({ sector: filters.sector === sector ? 'all' : sector });
    scrollToCatalog();
  }

  function resetFilters() {
    updateFilters({ ...DEFAULT_FILTERS });
  }

  return (
    <div className="flex flex-col gap-24">
      <section aria-labelledby="hero-title" className="relative grid items-center gap-12 pt-6 lg:min-h-[85svh] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-cyan-500 animate-pulse-dot" />
            Marketplace GGPEN · Angola
          </p>
          <h1 id="hero-title" className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] font-semibold tracking-tight text-text">
            O <span className="text-gradient">espaço</span> ao serviço de Angola.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Descubra, compare e compre soluções de observação da Terra, sensores e conectividade com cobertura confirmada para a sua província.
          </p>

          <SearchCommand
            value={filters.query}
            placeholders={searchPlaceholders}
            suggestions={searchMatches}
            onChange={(query) => updateFilters({ query })}
            onSubmit={scrollToCatalog}
            onOpenProduct={onOpenProduct}
          />

          <div className="flex flex-wrap gap-2" role="group" aria-label="Procuro soluções para">
            <span className="w-full text-sm text-muted">Procuro soluções para…</span>
            {sectors.map((sector) => {
              const { icon: Icon, label } = SECTORS[sector];
              const active = filters.sector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  aria-pressed={active}
                  onClick={() => chooseSector(sector)}
                  className={cx('chip', active && 'chip-active')}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter key={stat.id} value={stat.value} label={stat.label} decimals={stat.decimals} suffix={stat.suffix} />
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <img
            src="/logo-square.png"
            alt=""
            aria-hidden="true"
            className="hero-watermark pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[130%] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
          <OrbitHero className="max-w-[520px]" />
        </div>

        <AppLink
          href="#catalogo"
          aria-label="Ir para o catálogo"
          className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 animate-float rounded-full border border-border p-2 text-muted hover:text-text lg:block"
        >
          <ArrowDown aria-hidden="true" className="size-5" />
        </AppLink>
      </section>

      <Marquee label="Plataformas parceiras" items={partners} />

      <section id="catalogo" aria-labelledby="catalogo-title" className="flex scroll-mt-32 flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="eyebrow">Catálogo</p>
          <h2 id="catalogo-title" className="font-display text-4xl font-semibold text-text sm:text-5xl">
            Soluções prontas a ativar
          </h2>
          <p className="max-w-2xl text-muted">Cada produto indica se chega à sua zona antes de comprar.</p>
        </div>

        <FilterBar
          filters={filters}
          sectors={sectors}
          types={types}
          provinces={provinces}
          view={view}
          resultCount={results.length}
          onViewChange={setView}
          onChange={updateFilters}
          onReset={resetFilters}
          onOpenSheet={() => setSheetOpen(true)}
        />
        <FilterSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          resultCount={results.length}
          filters={filters}
          sectors={sectors}
          types={types}
          provinces={provinces}
          onChange={updateFilters}
          onReset={resetFilters}
        />

        {loading ? (
          <div role="status" aria-label="A carregar produtos" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : results.length === 0 ? (
          <EmptyState
            title="Ainda nada por esta zona"
            description="Nenhum produto corresponde a estes filtros. Experimente outro sector ou remova alguns critérios."
          >
            <div className="flex flex-wrap justify-center gap-2">
              {sectors.slice(0, 4).map((sector) => (
                <button key={sector} type="button" onClick={() => chooseSector(sector)} className="chip">
                  {SECTORS[sector].label}
                </button>
              ))}
            </div>
            <Button variant="secondary" onClick={resetFilters}>
              Limpar filtros
            </Button>
          </EmptyState>
        ) : (
          <motion.ul layout className={cx('grid gap-6', view === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1')}>
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((product) => (
                <motion.li
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard product={product} variant={view} accountProvinceId={accountProvinceId} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </section>

      {import.meta.env.DEV && (
        <div className="-mt-16 flex justify-end">
          <Button variant="ghost" size="sm" aria-pressed={!popularVisible} onClick={() => setPopularVisible((value) => !value)}>
            Demo: {popularVisible ? 'ocultar' : 'mostrar'} mais procurados
          </Button>
        </div>
      )}

      {popularItems.length > 0 && (
        <section aria-labelledby="popular-title" className="flex flex-col gap-6">
          <h2 id="popular-title" className="font-display text-2xl font-semibold text-text">
            Mais procurados
          </h2>
          <ul className="grid gap-6 sm:grid-cols-3">
            {popularItems.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} accountProvinceId={accountProvinceId} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="how-title" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">Como funciona</p>
          <h2 id="how-title" className="font-display text-4xl font-semibold text-text">
            Três passos até à sua solução.
          </h2>
        </div>
        <div className="flex flex-col gap-8">
          <ProgressSteps label="Etapas" steps={HOW_IT_WORKS.map((step) => step.title)} current={3} />
          <ol className="grid gap-4">
            {HOW_IT_WORKS.map((step, index) => (
              <li key={step.title} className="glass flex gap-4 rounded-3xl p-5">
                <span className="font-mono text-cyan-ink">{String(index + 1).padStart(2, '0')}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-lg font-semibold text-text">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
