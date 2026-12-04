import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowRight, MapPin, MapPinOff } from 'lucide-react';
import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { formatKz } from '../lib/format';
import { SECTORS } from '../lib/sectors';
import { cx } from '../lib/classNames';
import type { Product } from '../types';
import { AppLink } from './AppLink';
import { ProductCover } from './ProductCover';
import { RatingStars } from './RatingStars';

const MAX_TILT_DEG = 6;

interface ProductCardProps {
  product: Product;
  variant?: 'grid' | 'list';
  accountProvinceId: number | null;
}

export function ProductCard({ product, variant = 'grid', accountProvinceId }: ProductCardProps) {
  const reduce = useReducedMotion();
  const [canTilt] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  const tiltEnabled = canTilt && !reduce && variant === 'grid';
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 18 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 18 });
  const covered = accountProvinceId === null ? null : product.provinceIds.includes(accountProvinceId);
  const SectorIcon = SECTORS[product.sector].icon;

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--mx', `${px * 100}%`);
    event.currentTarget.style.setProperty('--my', `${py * 100}%`);
    if (tiltEnabled) {
      rawX.set((0.5 - py) * MAX_TILT_DEG * 2);
      rawY.set((px - 0.5) * MAX_TILT_DEG * 2);
    }
  }

  function resetTilt() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={tiltEnabled ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={cx(
        'group glass spotlight relative flex h-full overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-[0_30px_80px_-40px_var(--cyan-glow)]',
        variant === 'grid' ? 'flex-col' : 'flex-col sm:flex-row',
      )}
    >
      <div className={cx('relative shrink-0 overflow-hidden', variant === 'grid' ? 'aspect-[16/10]' : 'aspect-[16/10] sm:aspect-auto sm:w-64')}>
        <ProductCover sector={product.sector} />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {product.featured && <span className="badge tone-sun shine-sweep">Em destaque</span>}
          {product.isNew && <span className="badge tone-info">Novo</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-muted uppercase">
            <SectorIcon aria-hidden="true" className="size-3.5" />
            {product.platformName}
          </span>
          {covered !== null &&
            (covered ? (
              <span className="badge tone-ok">
                <MapPin aria-hidden="true" className="size-3.5" />
                Chega à sua zona
              </span>
            ) : (
              <span className="badge tone-muted">
                <MapPinOff aria-hidden="true" className="size-3.5" />
                Não chega à sua zona
              </span>
            ))}
        </div>

        <h3 className="font-display text-xl leading-tight font-semibold text-text">
          <AppLink href={`/produto/${product.slug}`} className="rounded-md outline-none after:absolute after:inset-0 hover:text-cyan-ink">
            {product.name}
          </AppLink>
        </h3>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{product.summary}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <div className="flex flex-col gap-1.5">
            <RatingStars average={product.ratingAverage} count={product.ratingCount} />
            <span className="font-mono text-lg font-semibold text-text">{formatKz(product.priceCents)}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-cyan-ink">
            Ver detalhes
            <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
