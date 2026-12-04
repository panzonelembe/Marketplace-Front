import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Button } from '../../components/Button';
import { CountUp } from '../../components/StatCounter';
import { Sparkline } from '../../components/Sparkline';
import { cx } from '../../lib/classNames';
import { formatKz, formatNumber, normalizeText } from '../../lib/format';
import { SECTORS } from '../../lib/sectors';
import type { KpiMetric, ManageDashboardProps, PlatformHealth } from '../../types';

const HEALTH_STYLE: Record<PlatformHealth, { label: string; tone: string }> = {
  ok: { label: 'Operacional', tone: 'tone-ok' },
  degraded: { label: 'Degradada', tone: 'tone-warn' },
  offline: { label: 'Indisponível', tone: 'tone-danger' },
};

function formatKpi(kpi: KpiMetric, value: number): string {
  return kpi.format === 'currency' ? formatKz(value) : formatNumber(value);
}

export default function ManageDashboard({
  kpis,
  platforms,
  products,
  salesBySector,
  onToggleFeatured,
  onWithdraw,
  onRestore,
}: ManageDashboardProps) {
  const [query, setQuery] = useState('');
  const [confirmingId, setConfirmingId] = useState<number | null>(null);

  const visibleProducts = useMemo(() => {
    const term = normalizeText(query);
    return term ? products.filter((product) => normalizeText(product.name).includes(term)) : products;
  }, [products, query]);

  const maxSales = Math.max(...salesBySector.map((item) => item.value), 1);

  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-3">
        <p className="eyebrow">Equipa GGPEN</p>
        <h1 className="font-display text-4xl font-semibold text-text sm:text-5xl">Gestão do marketplace</h1>
        <p className="max-w-2xl text-muted">Vendas, estado das plataformas e montra num só lugar.</p>
      </header>

      <section aria-label="Indicadores" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <article key={kpi.id} className="glass flex flex-col gap-4 rounded-3xl p-5">
            <p className="text-sm text-muted">{kpi.label}</p>
            <p className="font-display text-3xl font-semibold text-text">
              <CountUp value={kpi.value} format={(value) => formatKpi(kpi, value)} />
            </p>
            <Sparkline values={kpi.series} label={`Evolução de ${kpi.label.toLowerCase()} nos últimos meses`} />
          </article>
        ))}
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.2fr]">
        <section aria-labelledby="platforms-title" className="glass flex flex-col gap-5 rounded-3xl p-6">
          <h2 id="platforms-title" className="font-display text-xl font-semibold text-text">
            Plataformas parceiras
          </h2>
          <ul className="grid gap-3">
            {platforms.map((platform) => {
              const health = HEALTH_STYLE[platform.health];
              return (
                <li key={platform.slug} className="flex items-center justify-between gap-4 rounded-2xl border border-border p-4">
                  <span className="font-medium text-text">{platform.name}</span>
                  <span className={cx('badge', health.tone)}>
                    <span aria-hidden="true" className={cx('size-2 rounded-full bg-current', platform.health === 'ok' && 'animate-pulse-dot')} />
                    {health.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="sales-title" className="glass flex flex-col gap-5 rounded-3xl p-6">
          <h2 id="sales-title" className="font-display text-xl font-semibold text-text">
            Vendas por sector
          </h2>
          <ul className="grid gap-4">
            {salesBySector.map((item) => (
              <li key={item.sector} className="grid gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text">{SECTORS[item.sector].label}</span>
                  <span className="font-mono text-muted">{item.value}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-border">
                  <motion.div
                    className="h-full w-full origin-left rounded-full bg-cyan-500"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: item.value / maxSales }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="montra-title" className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="montra-title" className="font-display text-2xl font-semibold text-text">
            Produtos na montra
          </h2>
          <label htmlFor="montra-search" className="flex w-full flex-col gap-1.5 text-sm font-medium text-muted sm:w-80">
            Pesquisar produto
            <input
              id="montra-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="input-base h-11 font-normal"
            />
          </label>
        </div>

        <div className="glass overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <caption className="sr-only">Produtos na montra com vendas do mês e ações de gestão</caption>
            <thead className="border-b border-border text-muted">
              <tr>
                <th scope="col" className="px-5 py-4 font-medium">Produto</th>
                <th scope="col" className="px-5 py-4 font-medium">Sector</th>
                <th scope="col" className="px-5 py-4 font-medium">Preço</th>
                <th scope="col" className="px-5 py-4 font-medium">Vendas (mês)</th>
                <th scope="col" className="px-5 py-4 font-medium">Estado</th>
                <th scope="col" className="px-5 py-4 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {visibleProducts.map((product) => (
                <tr key={product.id} className="border-b border-border last:border-0">
                  <th scope="row" className="px-5 py-4 font-semibold text-text">{product.name}</th>
                  <td className="px-5 py-4 text-muted">{SECTORS[product.sector].label}</td>
                  <td className="px-5 py-4 font-mono text-text">{formatKz(product.priceCents)}</td>
                  <td className="px-5 py-4 font-mono text-text">{product.salesMonth}</td>
                  <td className="px-5 py-4">
                    <span className="flex flex-wrap gap-2">
                      {product.withdrawn ? (
                        <span className="badge tone-muted">Retirado</span>
                      ) : (
                        <span className="badge tone-ok">Publicado</span>
                      )}
                      {product.featured && <span className="badge tone-sun">Em destaque</span>}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {product.withdrawn ? (
                        <Button variant="secondary" size="sm" onClick={() => onRestore(product.id)}>
                          Repor
                        </Button>
                      ) : confirmingId === product.id ? (
                        <>
                          <Button variant="danger" size="sm" onClick={() => { onWithdraw(product.id); setConfirmingId(null); }}>
                            Confirmar retirada
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => setConfirmingId(null)}>
                            Manter
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button variant="secondary" size="sm" aria-pressed={product.featured} onClick={() => onToggleFeatured(product.id, !product.featured)}>
                            {product.featured ? 'Remover destaque' : 'Destacar'}
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => setConfirmingId(product.id)}>
                            Retirar
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visibleProducts.length === 0 && <p className="text-sm text-muted">Nenhum produto corresponde à pesquisa.</p>}
      </section>
    </div>
  );
}
