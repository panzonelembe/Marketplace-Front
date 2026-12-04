import { motion, useReducedMotion } from 'motion/react';
import { cx } from '../lib/classNames';

interface ProgressStepsProps {
  label: string;
  steps: string[];
  current: number;
  tone?: 'ok' | 'danger';
}

export function ProgressSteps({ label, steps, current, tone = 'ok' }: ProgressStepsProps) {
  const reduce = useReducedMotion();

  return (
    <ol aria-label={label} className="grid gap-3" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        const target = done ? 1 : active ? 0.5 : 0;

        return (
          <li key={step} aria-current={active ? 'step' : undefined} className="flex flex-col gap-2">
            <span className="block h-1.5 overflow-hidden rounded-full bg-border">
              <motion.span
                className={cx('block h-full w-full origin-left rounded-full', tone === 'danger' ? 'bg-danger' : 'bg-cyan-500')}
                initial={{ scaleX: reduce ? target : 0 }}
                whileInView={{ scaleX: target }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: 'easeOut' }}
              />
            </span>
            <span className={cx('text-xs leading-snug', done || active ? 'text-text' : 'text-muted')}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}
