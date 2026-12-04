import { Ban, CircleCheck, CircleX, LoaderCircle, RotateCcw, ShieldAlert, type LucideIcon } from 'lucide-react';
import { cx } from '../lib/classNames';
import type { PurchaseStatus } from '../types';

interface StatusStyle {
  label: string;
  Icon: LucideIcon;
  tone: string;
  spin?: boolean;
}

const STATUS_STYLE: Record<PurchaseStatus, StatusStyle> = {
  pending_confirmation: { label: 'A aguardar confirmação da plataforma', Icon: LoaderCircle, tone: 'tone-warn', spin: true },
  active: { label: 'Ativa', Icon: CircleCheck, tone: 'tone-ok' },
  refused: { label: 'Recusada pela plataforma', Icon: CircleX, tone: 'tone-danger' },
  failed: { label: 'Falhou, pode tentar novamente', Icon: RotateCcw, tone: 'tone-danger' },
  cancelled: { label: 'Cancelada', Icon: Ban, tone: 'tone-muted' },
  revoked: { label: 'Revogada', Icon: ShieldAlert, tone: 'tone-muted' },
};

export function StatusBadge({ status }: { status: PurchaseStatus }) {
  const { label, Icon, tone, spin } = STATUS_STYLE[status];

  return (
    <span className={cx('badge', tone)}>
      <Icon aria-hidden="true" className={cx('size-3.5', spin && 'animate-spin-slow')} />
      {label}
    </span>
  );
}
