import { cx } from '../lib/classNames';

const PROVINCE_DOTS = [
  { top: '34%', left: '58%', delay: '0s' },
  { top: '52%', left: '44%', delay: '0.9s' },
  { top: '63%', left: '62%', delay: '1.8s' },
  { top: '46%', left: '30%', delay: '0.4s' },
  { top: '70%', left: '40%', delay: '2.4s' },
];

interface OrbitHeroProps {
  className?: string;
}

export function OrbitHero({ className }: OrbitHeroProps) {
  return (
    <div role="img" aria-label="Ilustração da Terra com órbitas de satélites" className={cx('relative aspect-square w-full', className)}>
      <div aria-hidden="true" className="earth absolute inset-[16%] rounded-full" />
      <div aria-hidden="true" className="atmosphere absolute inset-[12%] rounded-full" />
      <div aria-hidden="true" className="orbit orbit-a">
        <div className="orbit-spin">
          <span className="orbit-sat" />
        </div>
      </div>
      <div aria-hidden="true" className="orbit orbit-b">
        <div className="orbit-spin orbit-spin-reverse">
          <span className="orbit-sat" />
        </div>
      </div>
      {PROVINCE_DOTS.map((dot) => (
        <span
          key={`${dot.top}-${dot.left}`}
          aria-hidden="true"
          className="city-dot"
          style={{ top: dot.top, left: dot.left, animationDelay: dot.delay }}
        />
      ))}
    </div>
  );
}
