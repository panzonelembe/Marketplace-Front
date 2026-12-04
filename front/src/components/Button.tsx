import { motion, useReducedMotion, useSpring, type HTMLMotionProps } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';
import { cx } from '../lib/classNames';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'bg-cyan-500 text-navy-950 shadow-[0_14px_40px_-16px_var(--cyan-glow)] hover:shadow-[0_18px_50px_-14px_var(--cyan-glow)]',
  secondary: 'glass text-text',
  ghost: 'text-text hover:bg-border',
  danger: 'bg-danger text-navy-950',
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-base',
  lg: 'h-14 px-8 text-base',
};

export function buttonStyles({ variant = 'primary', size = 'md' }: ButtonStyleOptions = {}): string {
  return cx(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-50',
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
  );
}

type ButtonProps = Omit<HTMLMotionProps<'button'>, 'ref' | 'children'> &
  ButtonStyleOptions & {
    magnetic?: boolean;
    children?: ReactNode;
  };

export function Button({
  variant = 'primary',
  size = 'md',
  magnetic = false,
  type = 'button',
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: ButtonProps) {
  const reduce = useReducedMotion();
  const canMagnetize = magnetic && !reduce;
  const x = useSpring(0, { stiffness: 300, damping: 22 });
  const y = useSpring(0, { stiffness: 300, damping: 22 });

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    onPointerMove?.(event);
    if (!canMagnetize || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.25);
  }

  function handlePointerLeave(event: PointerEvent<HTMLButtonElement>) {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      type={type}
      style={canMagnetize ? { x, y } : undefined}
      whileTap={reduce ? undefined : { scale: 0.97 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cx(buttonStyles({ variant, size }), className)}
      {...props}
    >
      {variant === 'primary' && <span aria-hidden="true" className="btn-shine" />}
      {children}
    </motion.button>
  );
}
