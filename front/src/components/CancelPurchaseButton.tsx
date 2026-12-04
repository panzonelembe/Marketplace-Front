import { router } from '@inertiajs/react';
import { useState } from 'react';

interface CancelPurchaseButtonProps {
  purchaseId: number;
  productName: string;
}

export function CancelPurchaseButton({ purchaseId, productName }: CancelPurchaseButtonProps) {
  const [isCancelling, setIsCancelling] = useState(false);

  function cancelPurchase() {
    if (!window.confirm(`Cancelar a compra de ${productName}?`)) {
      return;
    }

    router.post(
      `/compras/${purchaseId}/cancelar`,
      {},
      {
        preserveScroll: true,
        onStart: () => setIsCancelling(true),
        onFinish: () => setIsCancelling(false),
      },
    );
  }

  return (
    <button
      type="button"
      className="button button--danger"
      onClick={cancelPurchase}
      disabled={isCancelling}
      aria-busy={isCancelling}
      aria-label={`Cancelar compra de ${productName}`}
    >
      Cancelar
    </button>
  );
}
