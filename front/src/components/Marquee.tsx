import { Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { cx } from '../lib/classNames';
import type { Partner } from '../types';

interface MarqueeProps {
  label: string;
  items: Partner[];
}

export function Marquee({ label, items }: MarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label={label} className="relative overflow-hidden py-6 motion-reduce:overflow-x-auto">
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-pressed={paused}
        className="icon-button absolute top-2 right-4 z-10"
      >
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
        <span className="sr-only">{paused ? 'Retomar animação' : 'Pausar animação'}</span>
      </button>
      <div className={cx('flex w-max gap-4 animate-marquee motion-reduce:animate-none', paused && '[animation-play-state:paused]')}>
        {[...items, ...items].map((item, index) => (
          <span
            key={`${item.name}-${index}`}
            aria-hidden={index >= items.length ? true : undefined}
            className="glass flex items-center gap-3 rounded-full px-5 py-2.5 text-sm font-medium text-text"
          >
            <span className={cx('size-2 rounded-full', item.status === 'live' ? 'bg-success' : 'bg-sun')} />
            {item.name}
            {item.status === 'soon' && <span className="text-muted">Em breve</span>}
          </span>
        ))}
      </div>
    </section>
  );
}
