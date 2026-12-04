import { useState } from 'react';
import { formatDateTime, formatKz } from '../lib/format';
import type { Purchase, PurchaseStatus } from '../types';
import { AppLink } from './AppLink';
import { Button, buttonStyles } from './Button';
import { ProgressSteps } from './ProgressSteps';
import { StatusBadge } from './StatusBadge';

const PURCHASE_STEPS = ['Pedido enviado', 'Plataforma a confirmar', 'Ativa'];

const PROGRESS_BY_STATUS: Partial<Record<PurchaseStatus, { current: number; tone: 'ok' | 'danger' }>> = {
  pending_confirmation: { current: 1, tone: 'ok' },
  active: { current: 3, tone: 'ok' },
  refused: { current: 1, tone: 'danger' },
  failed: { current: 1, tone: 'danger' },
};

interface PurchaseCardProps {
  purchase: Purchase;
  onCancel: (purchaseId: number) => void;
}

export function PurchaseCard({ purchase, onCancel }: PurchaseCardProps) {
  const [confirming, setConfirming] = useState(false);
  const cancellable = purchase.status === 'pending_confirmation' || purchase.status === 'active';
  const progress = PROGRESS_BY_STATUS[purchase.status];

  return (
    <li className="glass flex flex-col gap-5 rounded-3xl p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="font-mono text-xs tracking-wider text-muted uppercase">{purchase.platformName}</p>
          <h2 className="font-display text-xl font-semibold text-text">{purchase.productName}</h2>
          <p className="text-sm text-muted">
            {formatDateTime(purchase.createdAt)} · {purchase.quantity} {purchase.quantity === 1 ? 'unidade' : 'unidades'} ·{' '}
            <span className="font-mono text-text">{formatKz(purchase.totalCents)}</span>
          </p>
        </div>
        <StatusBadge status={purchase.status} />
      </div>

      {progress && <ProgressSteps label="Progresso da compra" steps={PURCHASE_STEPS} current={progress.current} tone={progress.tone} />}

      {purchase.note && <p className="text-sm text-muted">{purchase.note}</p>}

      <div className="flex flex-wrap items-center gap-3">
        {purchase.status === 'active' && (
          <AppLink href={`/acesso/${purchase.id}`} className={buttonStyles({ size: 'sm' })}>
            Aceder
          </AppLink>
        )}
        {cancellable && !confirming && (
          <Button variant="ghost" size="sm" onClick={() => setConfirming(true)}>
            Cancelar
          </Button>
        )}
        {confirming && (
          <>
            <span className="text-sm text-muted">Cancelar esta compra?</span>
            <Button variant="danger" size="sm" onClick={() => onCancel(purchase.id)}>
              Confirmar cancelamento
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
              Manter
            </Button>
          </>
        )}
      </div>
    </li>
  );
}
