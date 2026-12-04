import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { formatNumber } from '../lib/format';

interface CountUpProps {
  value: number;
  decimals?: number;
  format?: (value: number) => string;
  duration?: number;
}

export function CountUp({ value, decimals = 0, format, duration = 1.4 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setCurrent(latest),
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  const shown = reduce ? value : current;
  const text = format ? format(shown) : formatNumber(shown, decimals);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {text}
    </span>
  );
}

interface StatCounterProps {
  value: number;
  label: string;
  decimals?: number;
  suffix?: string;
}

export function StatCounter({ value, label, decimals, suffix }: StatCounterProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="font-display text-3xl font-semibold text-text sm:text-4xl">
        <CountUp value={value} decimals={decimals} />
        {suffix}
      </p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}
