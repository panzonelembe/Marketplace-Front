import { formatMoney } from '../lib/format';
import { cx } from '../lib/classNames';

interface PriceTagProps {
  amount: number;
  currency: string;
  stale: boolean;
  size?: 'md' | 'lg';
}

export function PriceTag({ amount, currency, stale, size = 'md' }: PriceTagProps) {
  const formattedAmount = formatMoney(amount, currency);

  if (stale) {
    return (
      <p className={cx('price', 'price--stale', `price--${size}`)}>
        <span className="price__note">Preço a confirmar</span>
        <em className="price__value">{formattedAmount}</em>
      </p>
    );
  }

  return (
    <p className={cx('price', `price--${size}`)}>
      <span className="price__value">{formattedAmount}</span>
    </p>
  );
}
