import { cx } from '../lib/classNames';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg className={cx('brand-mark', className)} viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <circle cx="40" cy="40" r="12" className="brand-mark__planet" />
      <circle cx="40" cy="40" r="24" className="brand-mark__orbit" />
      <g className="brand-mark__satellite">
        <g transform="translate(64 40)">
          <rect x="-13" y="-2" width="5" height="4" className="brand-mark__panel" />
          <rect x="8" y="-2" width="5" height="4" className="brand-mark__panel" />
          <rect x="-4" y="-4" width="8" height="8" rx="1" className="brand-mark__body" />
        </g>
      </g>
    </svg>
  );
}

interface BrandProps {
  tone?: 'light' | 'dark';
}

export function Brand({ tone = 'light' }: BrandProps) {
  return (
    <span className={cx('brand', tone === 'dark' && 'brand--dark')}>
      <BrandMark />
      <span className="brand__text">
        <span className="brand__wordmark">GGPEN</span>
        <span className="brand__signature">Gabinete de Gestão do Programa Espacial Nacional</span>
      </span>
    </span>
  );
}
