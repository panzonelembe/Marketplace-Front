import { useMemo, useState } from 'react';
import { AppLink } from '../../components/AppLink';
import { buttonStyles } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { PurchaseCard } from '../../components/PurchaseCard';
import { cx } from '../../lib/classNames';
import type { PurchasesIndexProps, PurchaseStatus } from '../../types';

interface PurchaseGroup {
  id: string;
  label: string;
  statuses: PurchaseStatus[] | null;
}

const GROUPS: PurchaseGroup[] = [
  { id: 'all', label: 'Todas', statuses: null },
  { id: 'pending', label: 'A aguardar', statuses: ['pending_confirmation'] },
  { id: 'active', label: 'Ativas', statuses: ['active'] },
  { id: 'issues', label: 'Recusadas ou falhadas', statuses: ['refused', 'failed'] },
  { id: 'closed', label: 'Canceladas ou revogadas', statuses: ['cancelled', 'revoked'] },
];

export default function PurchasesIndex({ purchases, onCancel }: PurchasesIndexProps) {
  const [groupId, setGroupId] = useState('all');
  const group = GROUPS.find((item) => item.id === groupId) ?? GROUPS[0];

  const visible = useMemo(
    () => (group.statuses === null ? purchases : purchases.filter((purchase) => group.statuses?.includes(purchase.status))),
    [purchases, group],
  );

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <p className="eyebrow">Conta</p>
        <h1 className="font-display text-4xl font-semibold text-text sm:text-5xl">As minhas compras</h1>
        <p className="max-w-2xl text-muted">Acompanhe a confirmação de cada pedido e aceda aos produtos ativos.</p>
      </header>

      <div role="group" aria-label="Filtrar por estado" className="flex flex-wrap gap-2">
        {GROUPS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === groupId}
            onClick={() => setGroupId(item.id)}
            className={cx('chip', item.id === groupId && 'chip-active')}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p role="status" className="sr-only">
        {visible.length} {visible.length === 1 ? 'compra nesta vista' : 'compras nesta vista'}
      </p>

      {visible.length === 0 ? (
        <EmptyState title="Nenhuma compra nesta vista" description="Quando fizer um pedido, o estado aparece aqui.">
          <AppLink href="/" className={buttonStyles({ variant: 'secondary' })}>
            Ver o catálogo
          </AppLink>
        </EmptyState>
      ) : (
        <ul className="flex flex-col gap-4">
          {visible.map((purchase) => (
            <PurchaseCard key={purchase.id} purchase={purchase} onCancel={onCancel} />
          ))}
        </ul>
      )}
    </div>
  );
}
