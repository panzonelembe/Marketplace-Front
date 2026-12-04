import { Head, Link, router } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { Field } from '../../components/Field';
import { PriceTag } from '../../components/PriceTag';
import { formatMoney } from '../../lib/format';
import type { CheckoutShowProps } from '../../types';

const MAX_QUANTITY = 20;
const QUANTITY_OPTIONS = Array.from({ length: MAX_QUANTITY }, (_, index) => index + 1);

export default function CheckoutShow({ product, covered }: CheckoutShowProps) {
  const [quantity, setQuantity] = useState(1);
  const [idempotencyKey, setIdempotencyKey] = useState(() => crypto.randomUUID());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = product.price * quantity;

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.post(
      `/comprar/${product.id}`,
      { quantity },
      {
        headers: { 'Idempotency-Key': idempotencyKey },
        onStart: () => setIsSubmitting(true),
        onFinish: () => setIsSubmitting(false),
        onSuccess: () => setIdempotencyKey(crypto.randomUUID()),
      },
    );
  }

  return (
    <>
      <Head title={`Rever pedido · ${product.name}`} />

      <section className="container page-section">
        <nav aria-label="Caminho" className="breadcrumb">
          <ol>
            <li>
              <Link href="/">Catálogo</Link>
            </li>
            <li>
              <Link href={`/produto/${product.slug}`}>{product.name}</Link>
            </li>
            <li aria-current="page">Rever pedido</li>
          </ol>
        </nav>

        <h1 className="page-title">Rever pedido</h1>

        <div className="checkout__grid">
          <form className="form-stack" onSubmit={submitOrder} noValidate>
            <Field id="checkout-quantidade" label="Quantidade">
              {() => (
                <select
                  id="checkout-quantidade"
                  className="input"
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                >
                  {QUANTITY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <div className="button-row">
              <button
                type="submit"
                className="button button--primary"
                disabled={!covered || isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? 'A enviar…' : 'Confirmar compra'}
              </button>
              <Link href={`/produto/${product.slug}`} className="button button--ghost">
                Voltar ao produto
              </Link>
            </div>
          </form>

          <aside className="summary-card" aria-label="Resumo do pedido">
            <p className="eyebrow">{product.platform.name}</p>
            <h2 className="summary-card__title">{product.name}</h2>

            <dl className="summary-list">
              <div>
                <dt>Preço unitário</dt>
                <dd>
                  <PriceTag amount={product.price} currency={product.currency} stale={product.stale} />
                </dd>
              </div>
              <div>
                <dt>Quantidade</dt>
                <dd>{quantity}</dd>
              </div>
              <div>
                <dt>Total</dt>
                <dd className="summary-card__total">{formatMoney(total, product.currency)}</dd>
              </div>
            </dl>

            {covered ? (
              <p className="coverage-ok">A sua localização está coberta por este produto.</p>
            ) : (
              <p className="coverage-note" role="alert">
                Este produto não chega à sua localização. Volte ao produto para ver alternativas.
              </p>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
