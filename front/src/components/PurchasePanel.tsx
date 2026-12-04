import { AnimatePresence, motion } from 'motion/react';
import { CircleCheck, Minus, Plus } from 'lucide-react';
import { formatKz } from '../lib/format';
import type { ProductDetail } from '../types';
import { Button } from './Button';

export const MAX_QUANTITY = 20;

export type CoverageStatus = 'unknown' | 'covered' | 'blocked';

interface PurchasePanelProps {
  product: ProductDetail;
  quantity: number;
  coverage: CoverageStatus;
  notified: boolean;
  onQuantityChange: (quantity: number) => void;
  onBuy: () => void;
  onNotify: () => void;
}

export function PurchasePanel({ product, quantity, coverage, notified, onQuantityChange, onBuy, onNotify }: PurchasePanelProps) {
  const totalCents = product.priceCents * quantity;

  return (
    <section aria-label="Comprar" className="glass-strong flex flex-col gap-6 rounded-3xl p-6">
      <div>
        <p className="text-sm text-muted">Preço unitário</p>
        <p className="font-mono text-3xl font-semibold text-text">{formatKz(product.priceCents)}</p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span id="quantity-label" className="font-medium text-text">
          Quantidade
        </span>
        <div role="group" aria-labelledby="quantity-label" className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Diminuir quantidade"
            disabled={quantity <= 1}
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="icon-button"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>
          <output className="w-10 text-center font-mono text-xl text-text">{quantity}</output>
          <button
            type="button"
            aria-label="Aumentar quantidade"
            disabled={quantity >= MAX_QUANTITY}
            onClick={() => onQuantityChange(Math.min(MAX_QUANTITY, quantity + 1))}
            className="icon-button"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1 border-t border-border pt-5" aria-live="polite">
        <p className="text-sm text-muted">Total</p>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={totalCents}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="font-mono text-4xl font-semibold text-text"
          >
            {formatKz(totalCents)}
          </motion.p>
        </AnimatePresence>
      </div>

      {coverage === 'covered' && (
        <p className="flex items-center gap-2 text-sm ink-ok">
          <CircleCheck aria-hidden="true" className="size-4" />
          A sua zona está coberta.
        </p>
      )}
      {coverage === 'blocked' && <p className="text-sm ink-danger">Este produto não chega à sua zona. Pode pedir um aviso quando chegar.</p>}
      {coverage === 'unknown' && <p className="text-sm text-muted">Entre na sua conta para confirmar a cobertura.</p>}

      <Button magnetic size="lg" className="w-full" disabled={coverage !== 'covered'} onClick={onBuy}>
        Comprar
      </Button>

      {coverage === 'blocked' && (
        <Button variant="secondary" className="w-full" disabled={notified} onClick={onNotify}>
          {notified ? (
            <>
              <CircleCheck aria-hidden="true" className="size-4" />
              Aviso ativo
            </>
          ) : (
            'Avisar-me quando chegar à minha zona'
          )}
        </Button>
      )}
    </section>
  );
}
