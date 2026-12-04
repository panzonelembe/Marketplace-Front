import { Satellite } from 'lucide-react';
import { cx } from '../lib/classNames';

interface OrbitHeroProps {
  className?: string;
}

export function OrbitHero({ className }: OrbitHeroProps) {
  return (
    <div role="img" aria-label="Ilustração da Terra com satélites em órbita" className={cx('relative aspect-square w-full', className)}>
      <img src="/earth.png" alt="" aria-hidden="true" className="earth-image absolute inset-[4%] size-[92%] rounded-full object-cover" />
      <div aria-hidden="true" className="atmosphere absolute inset-[2%] rounded-full" />
      <div aria-hidden="true" className="orbit orbit-a">
        <div className="orbit-spin">
          <span className="orbit-sat">
            <Satellite className="size-9 text-cyan-ink" strokeWidth={1.8} />
          </span>
        </div>
      </div>
      <div aria-hidden="true" className="orbit orbit-b">
        <div className="orbit-spin orbit-spin-reverse">
          <span className="orbit-sat orbit-sat-far">
            <Satellite className="size-7 text-sun" strokeWidth={1.8} />
          </span>
        </div>
      </div>
    </div>
  );
}
