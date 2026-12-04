import { motion, useTransform, type MotionValue } from 'motion/react';
import { cx } from '../lib/classNames';

const REVEAL_SPAN = 0.22;
const MAX_OPACITY = 0.6;
const CLIP_START_PERCENT = 50;

interface DepthImageProps {
  src: string;
  progress: MotionValue<number>;
  center: number;
  depth: number;
  reveal: boolean;
  className?: string;
}

export function DepthImage({ src, progress, center, depth, reveal, className }: DepthImageProps) {
  const keys = [center - REVEAL_SPAN, center - REVEAL_SPAN / 3, center + REVEAL_SPAN / 3, center + REVEAL_SPAN];
  const opacity = useTransform(progress, keys, [0, MAX_OPACITY, MAX_OPACITY, 0]);
  const y = useTransform(progress, [0, 1], [depth, -depth]);
  const inset = useTransform(progress, [keys[0], keys[1]], [reveal ? CLIP_START_PERCENT : 0, 0]);
  const clipPath = useTransform(inset, (value) => `inset(${value}% 0% ${value}% 0%)`);

  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden="true"
      style={{ opacity, y, clipPath }}
      className={cx('depth-image absolute object-cover', className)}
    />
  );
}
