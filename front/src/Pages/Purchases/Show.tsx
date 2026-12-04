import { Head, Link } from '@inertiajs/react';
import { PurchaseStatusPanel } from '../../components/PurchaseStatusPanel';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateTime, formatMoney } from '../../lib/format';
import type { PurchaseShowProps } from '../../types';

export default function PurchaseShow({ purchase, product }: PurchaseShowProps) {
  return (
    <>
      <Head title={`Estado da compra · ${product.name}`} />

      <section className="container page-section">
        <nav aria-label="Caminho" className="breadcrumb">
          <ol>
            <li>
              <Link href="/compras">As minhas compras</Link>
            </li>
            <li aria-current="page">Estado da compra</li>
          </ol>
        </nav>

        <header className="page-header">
          <p className="eyebrow">{purchase.platform.name}</p>
          <h1 className="page-title">{product.name}</h1>
          <StatusBadge status={purchase.status} />
        </header>

        <dl className="definition-list">
          <div>
            <dt>Quantidade</dt>
            <dd>{purchase.quantity}</dd>
          </div>
          <div>
            <dt>Total</dt>
            <dd>{formatMoney(purchase.total, purchase.currency)}</dd>
          </div>
          <div>
            <dt>Data do pedido</dt>
            <dd>
              <time dateTime={purchase.created_at}>{formatDateTime(purchase.created_at)}</time>
            </dd>
          </div>
        </dl>

        <PurchaseStatusPanel purchase={purchase} product={product} />

        <section className="section" aria-labelledby="historico-titulo">
          <h2 id="historico-titulo" className="section-title">
            Histórico
          </h2>
          {purchase.events.length === 0 ? (
            <p className="muted">Ainda não há eventos registados.</p>
          ) : (
            <ol className="timeline">
              {purchase.events.map((event) => (
                <li key={event.id}>
                  <span>{event.label}</span>
                  <time dateTime={event.created_at}>{formatDateTime(event.created_at)}</time>
                </li>
              ))}
            </ol>
          )}
        </section>
      </section>
    </>
  );
}
