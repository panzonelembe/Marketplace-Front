import { Head, Link } from '@inertiajs/react';
import { CancelPurchaseButton } from '../../components/CancelPurchaseButton';
import { Pagination } from '../../components/Pagination';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateTime, formatMoney } from '../../lib/format';
import type { Purchase, PurchasesIndexProps } from '../../types';

function PurchaseRow({ purchase }: { purchase: Purchase }) {
  const canCancel = purchase.status === 'pending_confirmation' || purchase.status === 'active';

  return (
    <li className="purchase-card">
      <div className="purchase-card__main">
        <p className="eyebrow">{purchase.platform.name}</p>
        <h2 className="purchase-card__title">{purchase.product.name}</h2>
        <p className="muted">
          {formatDateTime(purchase.created_at)} · {purchase.quantity} un. · {formatMoney(purchase.total, purchase.currency)}
        </p>
      </div>

      <StatusBadge status={purchase.status} />

      <div className="button-row">
        <Link
          href={`/compras/${purchase.id}`}
          className="button button--ghost"
          aria-label={`Ver estado da compra de ${purchase.product.name}`}
        >
          Ver estado
        </Link>
        {purchase.status === 'active' && (
          <Link
            href={`/acesso/${purchase.id}`}
            className="button button--primary"
            aria-label={`Ver acesso a ${purchase.product.name}`}
          >
            Acesso
          </Link>
        )}
        {canCancel && <CancelPurchaseButton purchaseId={purchase.id} productName={purchase.product.name} />}
      </div>
    </li>
  );
}

export default function PurchasesIndex({ purchases }: PurchasesIndexProps) {
  return (
    <>
      <Head title="As minhas compras" />

      <section className="container page-section">
        <h1 className="page-title">As minhas compras</h1>

        {purchases.data.length === 0 ? (
          <div className="empty-state">
            <h2 className="section-title">Ainda não tem compras</h2>
            <p>Explore o catálogo e encontre a solução certa para a sua terra ou empresa.</p>
            <Link href="/" className="button button--primary">
              Explorar o catálogo
            </Link>
          </div>
        ) : (
          <>
            <ul className="purchase-list">
              {purchases.data.map((purchase) => (
                <PurchaseRow key={purchase.id} purchase={purchase} />
              ))}
            </ul>
            <Pagination {...purchases} />
          </>
        )}
      </section>
    </>
  );
}
