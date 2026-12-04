import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { formatDate, formatRating } from '../lib/format';
import { cx } from '../lib/classNames';
import type { RatingDistribution, Review } from '../types';

const STAR_LEVELS = [5, 4, 3, 2, 1];

interface ReviewsSectionProps {
  distribution: RatingDistribution;
  average: number | null;
  count: number;
  reviews: Review[];
}

export function ReviewsSection({ distribution, average, count, reviews }: ReviewsSectionProps) {
  return (
    <section aria-labelledby="reviews-title" className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="flex flex-col gap-4">
        <h2 id="reviews-title" className="font-display text-2xl font-semibold text-text">
          Avaliações
        </h2>
        {count === 0 ? (
          <p className="text-muted">Ainda sem avaliações. Seja o primeiro a partilhar a sua experiência.</p>
        ) : (
          <div className="flex items-end gap-4">
            <p className="font-mono text-5xl font-semibold text-text">{formatRating(average)}</p>
            <p className="pb-2 text-sm text-muted">em {count} avaliações</p>
          </div>
        )}
        <ul className="mt-2 grid gap-2">
          {STAR_LEVELS.map((level) => {
            const votes = distribution[level - 1];
            const share = count > 0 ? votes / count : 0;
            return (
              <li key={level} className="flex items-center gap-3 text-sm">
                <span className="w-12 font-mono text-muted">{level} ★</span>
                <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-border">
                  <motion.span
                    className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-star"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: share }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                </span>
                <span className="w-8 text-right font-mono text-muted">{votes}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <ul className="grid gap-4">
        {reviews.map((review) => (
          <li key={review.id} className="glass flex flex-col gap-3 rounded-3xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-medium text-text">{review.author}</p>
              {review.isExample && <span className="badge tone-muted">Dados de exemplo</span>}
            </div>
            <div className="flex items-center gap-2">
              <span role="img" aria-label={`${review.score} de 5 estrelas`} className="inline-flex">
                {[1, 2, 3, 4, 5].map((slot) => (
                  <Star key={slot} aria-hidden="true" className={cx('size-4', slot <= review.score ? 'fill-star text-star' : 'text-border')} />
                ))}
              </span>
              <time dateTime={review.date} className="text-xs text-muted">
                {formatDate(review.date)}
              </time>
            </div>
            <p className="leading-relaxed text-text/90">{review.comment}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
