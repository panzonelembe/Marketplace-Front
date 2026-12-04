import { cx } from '../lib/classNames';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={cx('inline-flex shrink-0 rounded-xl bg-white px-2.5 py-1.5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)]', className)}>
      <img src="/logo.png" alt="GGPEN, Gabinete de Gestão do Programa Espacial Nacional" className="h-10 w-auto" />
    </span>
  );
}
