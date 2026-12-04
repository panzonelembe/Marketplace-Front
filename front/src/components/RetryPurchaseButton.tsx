import { router } from '@inertiajs/react';
import { useState } from 'react';

interface RetryPurchaseButtonProps {
  productId: number;
  quantity: number;
}

export function RetryPurchaseButton({ productId, quantity }: RetryPurchaseButtonProps) {
  const [isRetrying, setIsRetrying] = useState(false);

  function retryPurchase() {
    router.post(
      `/comprar/${productId}`,
      { quantity },
      {
        headers: { 'Idempotency-Key': crypto.randomUUID() },
        onStart: () => setIsRetrying(true),
        onFinish: () => setIsRetrying(false),
      },
    );
  }

  return (
    <button
      type="button"
      className="button button--primary"
      onClick={retryPurchase}
      disabled={isRetrying}
      aria-busy={isRetrying}
    >
      {isRetrying ? 'A repetir…' : 'Repetir'}
    </button>
  );
}
