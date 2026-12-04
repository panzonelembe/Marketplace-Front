import { formatRatingAverage } from '../lib/format';

interface RatingStarsProps {
  average: number | null;
  count: number;
}

const MAX_STARS = 5;

export function RatingStars({ average, count }: RatingStarsProps) {
  if (average === null || count === 0) {
    return null;
  }

  const filledStars = Math.min(MAX_STARS, Math.max(0, Math.round(average)));
  const stars = '★'.repeat(filledStars) + '☆'.repeat(MAX_STARS - filledStars);
  const reviewsLabel = count === 1 ? 'avaliação' : 'avaliações';

  return (
    <p className="rating">
      <span className="rating__stars" aria-hidden="true">
        {stars}
      </span>
      <span>
        {formatRatingAverage(average)} de 5 ({count} {reviewsLabel})
      </span>
    </p>
  );
}
