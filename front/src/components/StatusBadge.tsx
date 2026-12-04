import type { PurchaseStatus } from '../types';
import { cx } from '../lib/classNames';
import { PURCHASE_STATUS_LABEL, PURCHASE_STATUS_TONE } from '../lib/purchaseStatus';

interface StatusBadgeProps {
  status: PurchaseStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={cx('status-badge', `status-badge--${PURCHASE_STATUS_TONE[status]}`)}>
      {PURCHASE_STATUS_LABEL[status]}
    </span>
  );
}
