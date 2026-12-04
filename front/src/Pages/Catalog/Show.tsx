import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { CoverageBlocked } from '../../components/CoverageBlocked';
import { CoverArt } from '../../components/CoverArt';
import { Field } from '../../components/Field';
import { PriceTag } from '../../components/PriceTag';
import { RatingStars } from '../../components/RatingStars';
import { SuggestionList } from '../../components/SuggestionList';
import { formatDateTime } from '../../lib/format';
import type { CatalogShowProps, SharedProps } from '../../types';

const SCORE_OPTIONS = [1, 2, 3, 4, 5];
const MAX_SCORE = 5;

export default function CatalogShow({ product, covered, suggestions, ratings }: CatalogShowProps) {
  const { auth } = usePage<SharedProps>().props;
  const [isBuying, setIsBuying] = useState(false);
  const review = useForm({ score: 5, comment: '' });

  const isBlocked = auth !== null && covered === false;

  function buyProduct() {
    router.post(
      `/comprar/${product.id}`,
      { quantity: 1 },
      {
        headers: { 'Idempotency-Key': crypto.randomUUID() },
        onStart: () => setIsBuying(true),
        onFinish: () => setIsBuying(false),
      },
    );
  }

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    review.post(`/produto/${product.id}/avaliar`, {
      preserveScroll: true,
      onSuccess: () => review.reset('comment'),
    });
  }

  return (
    <>
      <Head title={product.name} />

      <div className="container">
        <nav aria-label="Caminho" className="breadcrumb">
          <ol>
            <li>
              <Link href="/">Catálogo</Link>
            </li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <article className="product-detail">
          <div className="product-detail__cover">
            {product.cover_path ? (
              <img src={product.cover_path} alt={product.name} />
            ) : (
              <CoverArt sector={product.sector} />
            )}
          </div>

          <div className="product-detail__body">
            <p className="eyebrow">
              {product.platform.name} · {product.sector} · {product.type}
            </p>
            <h1 className="page-title">{product.name}</h1>
            <RatingStars average={product.rating_avg} count={product.rating_count} />
            <PriceTag amount={product.price} currency={product.currency} stale={product.stale} size="lg" />
            <p className="lead">{product.summary}</p>
            <p className="prose whitespace-pre-line">{product.description}</p>

            {product.coverages.length > 0 && (
              <p className="muted">
                Cobertura: {product.coverages.map((coverage) => coverage.province_name).join(', ')}
              </p>
            )}

            {!auth && (
              <div className="callout">
                <p>Entre na sua conta para verificar a cobertura e comprar este produto.</p>
                <Link href="/entrar" className="button button--primary">
                  Entrar para comprar
                </Link>
              </div>
            )}

            {isBlocked && <CoverageBlocked productId={product.id} alternatives={suggestions} />}

            {auth && covered === true && (
              <div className="purchase-actions">
                <button
                  type="button"
                  className="button button--primary"
                  onClick={buyProduct}
                  disabled={isBuying}
                  aria-busy={isBuying}
                >
                  {isBuying ? 'A enviar…' : 'Comprar'}
                </button>
                <Link href={`/comprar/${product.id}`} className="button button--ghost">
                  Rever pedido
                </Link>
              </div>
            )}
          </div>
        </article>

        {!isBlocked && (
          <SuggestionList titleId="sugestoes-titulo" title="Também pode interessar" suggestions={suggestions} />
        )}

        <section className="section" aria-labelledby="avaliacoes-titulo">
          <h2 id="avaliacoes-titulo" className="section-title">
            Avaliações
          </h2>

          {ratings.length === 0 ? (
            <p className="muted">Ainda não há avaliações para este produto.</p>
          ) : (
            <ul className="rating-list">
              {ratings.map((rating) => (
                <li key={rating.id} className="rating-item">
                  <p className="rating-item__head">
                    <span role="img" aria-label={`${rating.score} de ${MAX_SCORE} estrelas`}>
                      {'★'.repeat(rating.score)}
                      {'☆'.repeat(MAX_SCORE - rating.score)}
                    </span>
                    {rating.account && <span>{rating.account.name}</span>}
                    <time dateTime={rating.created_at}>{formatDateTime(rating.created_at)}</time>
                  </p>
                  {rating.comment && <p>{rating.comment}</p>}
                </li>
              ))}
            </ul>
          )}

          {auth ? (
            <form className="review-form form-stack" onSubmit={submitReview} noValidate>
              <fieldset className="fieldset">
                <legend>Nota</legend>
                <div className="radio-row">
                  {SCORE_OPTIONS.map((score) => (
                    <label key={score} className="radio-chip">
                      <input
                        type="radio"
                        name="score"
                        value={score}
                        checked={review.data.score === score}
                        onChange={() => review.setData('score', score)}
                      />
                      {score}
                    </label>
                  ))}
                </div>
                {review.errors.score && (
                  <p className="field__error" role="alert">
                    {review.errors.score}
                  </p>
                )}
              </fieldset>

              <Field id="avaliacao-comentario" label="Comentário (opcional)" error={review.errors.comment}>
                {(describedBy) => (
                  <textarea
                    id="avaliacao-comentario"
                    className="input"
                    rows={3}
                    maxLength={1000}
                    value={review.data.comment}
                    onChange={(event) => review.setData('comment', event.target.value)}
                    aria-describedby={describedBy}
                    aria-invalid={Boolean(review.errors.comment)}
                  />
                )}
              </Field>

              <div>
                <button type="submit" className="button button--primary" disabled={review.processing}>
                  Publicar avaliação
                </button>
              </div>
            </form>
          ) : (
            <p>
              <Link href="/entrar">Entre</Link> para avaliar este produto.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
