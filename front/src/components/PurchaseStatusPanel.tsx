import { Link } from '@inertiajs/react';
import type { ProductItem, Purchase, RefusalCode } from '../types';
import { cx } from '../lib/classNames';
import { isRefusalCode, REFUSAL_MESSAGE } from '../lib/purchaseStatus';
import { CancelPurchaseButton } from './CancelPurchaseButton';
import { Countdown } from './Countdown';
import { RetryPurchaseButton } from './RetryPurchaseButton';

const CONFIRMATION_WINDOW_MINUTES = 15;

interface PurchaseStatusPanelProps {
  purchase: Purchase;
  product: ProductItem;
}

export function PurchaseStatusPanel({ purchase, product }: PurchaseStatusPanelProps) {
  switch (purchase.status) {
    case 'pending_confirmation':
      return <PendingPanel purchase={purchase} product={product} />;
    case 'failed':
      return <FailedPanel purchase={purchase} />;
    case 'refused':
      return <RefusedPanel purchase={purchase} product={product} />;
    case 'active':
      return <ActivePanel purchase={purchase} />;
    case 'cancelled':
      return <CancelledPanel />;
  }
}

function PendingPanel({ purchase, product }: PurchaseStatusPanelProps) {
  return (
    <section className={cx('status-panel', 'status-panel--pending')} aria-labelledby="status-title">
      <h2 id="status-title">Aguarda confirmação</h2>
      <p>
        <strong>Ainda não é uma compra ativa.</strong> O acesso só fica disponível depois de a compra ser confirmada.
      </p>
      <div className="countdown-row">
        <span>Tempo restante para confirmar:</span>
        <Countdown startedAt={purchase.created_at} minutes={CONFIRMATION_WINDOW_MINUTES} />
      </div>
      <CancelPurchaseButton purchaseId={purchase.id} productName={product.name} />
    </section>
  );
}

function FailedPanel({ purchase }: { purchase: Purchase }) {
  return (
    <section className="status-panel status-panel--danger" aria-labelledby="status-title">
      <h2 id="status-title">Não foi possível confirmar</h2>
      {purchase.failure_reason && <p>Motivo: {purchase.failure_reason}</p>}
      <RetryPurchaseButton productId={purchase.product_id} quantity={purchase.quantity} />
    </section>
  );
}

function RefusedPanel({ purchase, product }: PurchaseStatusPanelProps) {
  const refusalCode = isRefusalCode(purchase.failure_reason) ? purchase.failure_reason : null;
  const message = refusalCode ? REFUSAL_MESSAGE[refusalCode] : (purchase.failure_reason ?? 'A compra foi recusada.');

  return (
    <section className="status-panel status-panel--danger" aria-labelledby="status-title">
      <h2 id="status-title">Compra recusada</h2>
      <p>{message}</p>
      {refusalCode ? (
        <RefusalAction code={refusalCode} purchase={purchase} product={product} />
      ) : (
        <Link href="/" className="button button--primary">
          Voltar ao catálogo
        </Link>
      )}
    </section>
  );
}

function RefusalAction({ code, purchase, product }: { code: RefusalCode } & PurchaseStatusPanelProps) {
  switch (code) {
    case 'OUT_OF_COVERAGE':
      return (
        <Link href="/conta" className="button button--primary">
          Mudar localização
        </Link>
      );
    case 'UNPUBLISHED':
      return (
        <Link href="/" className="button button--primary">
          Voltar ao catálogo
        </Link>
      );
    case 'OUT_OF_STOCK':
      return (
        <Link href={`/produto/${product.slug}`} className="button button--primary">
          Ver produto
        </Link>
      );
    case 'PRICE_CHANGED':
    case 'INVALID_PAYLOAD':
      return (
        <Link href={`/comprar/${purchase.product_id}`} className="button button--primary">
          Rever pedido
        </Link>
      );
  }
}

function ActivePanel({ purchase }: { purchase: Purchase }) {
  return (
    <section className="status-panel" aria-labelledby="status-title">
      <h2 id="status-title">Compra confirmada</h2>
      {purchase.grant && (
        <p>
          Referência de ativação: <code className="reference">{purchase.grant.reference}</code>
        </p>
      )}
      <Link href={`/acesso/${purchase.id}`} className="button button--primary">
        Ver acesso
      </Link>
    </section>
  );
}

function CancelledPanel() {
  return (
    <section className="status-panel" aria-labelledby="status-title">
      <h2 id="status-title">Compra cancelada</h2>
      <p>Esta compra foi cancelada e não gera acesso.</p>
    </section>
  );
}
