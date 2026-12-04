import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { Pagination } from '../../components/Pagination';
import { formatMoney } from '../../lib/format';
import type { ManagedProduct, ManageDashboardProps, StaffTotals } from '../../types';

const REVENUE_CURRENCY = 'AOA';

interface KpiCardProps {
  label: string;
  value: string;
}

function KpiCard({ label, value }: KpiCardProps) {
  return (
    <div className="kpi-card">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function KpiGrid({ totals }: { totals: StaffTotals }) {
  return (
    <dl className="kpi-grid">
      <KpiCard label="Vendas no mês" value={String(totals.sales_month)} />
      <KpiCard label="Receita no mês" value={formatMoney(totals.revenue_month, REVENUE_CURRENCY)} />
      <KpiCard label="Pendentes" value={String(totals.pending)} />
      <KpiCard label="Falhadas" value={String(totals.failed)} />
      <KpiCard label="Clientes" value={String(totals.clients)} />
    </dl>
  );
}

function ProductRow({ product }: { product: ManagedProduct }) {
  const [isUpdating, setIsUpdating] = useState(false);

  const featureLabel = product.featured ? 'Remover destaque' : 'Destacar';
  const availabilityLabel = product.withdrawn ? 'Repor' : 'Retirar';
  const availabilityPath = product.withdrawn ? 'repor' : 'retirar';

  function toggleFeatured() {
    router.post(
      `/gestao/produtos/${product.id}/destaque`,
      { on: !product.featured },
      { preserveScroll: true, onStart: () => setIsUpdating(true), onFinish: () => setIsUpdating(false) },
    );
  }

  function toggleAvailability() {
    router.post(
      `/gestao/produtos/${product.id}/${availabilityPath}`,
      {},
      { preserveScroll: true, onStart: () => setIsUpdating(true), onFinish: () => setIsUpdating(false) },
    );
  }

  return (
    <tr>
      <th scope="row">{product.name}</th>
      <td>{product.sector}</td>
      <td>{formatMoney(product.price, product.currency)}</td>
      <td>{product.sales_month}</td>
      <td>
        {product.withdrawn ? 'Retirado' : 'Publicado'}
        {product.featured && ' · Em destaque'}
      </td>
      <td>
        <div className="table-actions">
          <button
            type="button"
            className="button button--ghost"
            onClick={toggleFeatured}
            disabled={isUpdating}
            aria-label={`${featureLabel}: ${product.name}`}
          >
            {featureLabel}
          </button>
          <button
            type="button"
            className="button button--ghost"
            onClick={toggleAvailability}
            disabled={isUpdating}
            aria-label={`${availabilityLabel}: ${product.name}`}
          >
            {availabilityLabel}
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function ManageDashboard({ totals, products }: ManageDashboardProps) {
  return (
    <>
      <Head title="Gestão GGPEN" />

      <section className="container page-section">
        <h1 className="page-title">Gestão GGPEN</h1>
        <KpiGrid totals={totals} />

        <h2 className="section-title">Produtos na montra</h2>
        <div className="table-wrap">
          <table className="data-table">
            <caption className="visually-hidden">Produtos na montra GGPEN</caption>
            <thead>
              <tr>
                <th scope="col">Produto</th>
                <th scope="col">Sector</th>
                <th scope="col">Preço</th>
                <th scope="col">Vendas (mês)</th>
                <th scope="col">Estado</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.data.map((product) => (
                <ProductRow key={product.id} product={product} />
              ))}
            </tbody>
          </table>
        </div>

        <Pagination {...products} />
      </section>
    </>
  );
}
