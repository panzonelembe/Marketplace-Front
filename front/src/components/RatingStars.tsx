import { Star } from 'lucide-react';
import { formatRating } from '../lib/format';
import { cx } from '../lib/classNames';

const STAR_SLOTS = [1, 2, 3, 4, 5];

interface RatingStarsProps {
  average: number | null;
  count: number;
}

export function RatingStars({ average, count }: RatingStarsProps) {
  if (average === null || count === 0) {
    return <span className="text-sm text-muted">Sem avaliações</span>;
  }

  const filled = Math.round(average);

  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <span role="img" aria-label={`${formatRating(average)} de 5 estrelas`} className="inline-flex">
        {STAR_SLOTS.map((slot) => (
          <Star
            key={slot}
            aria-hidden="true"
            className={cx('size-4', slot <= filled ? 'fill-star text-star' : 'text-border')}
          />
        ))}
      </span>
      <span className="font-mono text-text">{formatRating(average)}</span>
      <span>({count})</span>
    </span>
  );
}
