import { Link } from '@inertiajs/react';
import type { ProductItem } from '../types';
import { CoverArt } from './CoverArt';
import { PriceTag } from './PriceTag';
import { RatingStars } from './RatingStars';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card__cover">
        {product.cover_path ? (
          <img src={product.cover_path} alt="" loading="lazy" />
        ) : (
          <CoverArt sector={product.sector} />
        )}
      </div>

      <div className="product-card__body">
        <p className="product-card__meta">
          {product.sector} · {product.type}
        </p>
        <h3 className="product-card__title">
          <Link href={`/produto/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__summary">{product.summary}</p>

        <div className="product-card__footer">
          <RatingStars average={product.rating_avg} count={product.rating_count} />
          <PriceTag amount={product.price} currency={product.currency} stale={product.stale} />
          <p className="product-card__platform">{product.platform.name}</p>
        </div>
      </div>
    </article>
  );
}
