import { motion, useTransform, type MotionValue } from 'motion/react';

const FADE_SPAN = 0.34;
const FADE_SHAPE = 0.12;
const MAX_BLUR_PX = 10;

interface GiantWordProps {
  progress: MotionValue<number>;
  center: number;
  label: string;
  depth: number;
}

export function GiantWord({ progress, center, label, depth }: GiantWordProps) {
  const keys = [center - FADE_SPAN, center - FADE_SHAPE, center + FADE_SHAPE, center + FADE_SPAN];
  const opacity = useTransform(progress, keys, [0, 1, 1, 0]);
  const blur = useTransform(progress, keys, [MAX_BLUR_PX, 0, 0, MAX_BLUR_PX]);
  const filter = useTransform(blur, (value) => `blur(${value}px)`);
  const y = useTransform(progress, [0, 1], [depth, -depth]);

  return (
    <motion.p aria-hidden="true" style={{ opacity, filter, y }} className="giant-word absolute inset-x-0 top-1/2 -translate-y-1/2">
      {label}
    </motion.p>
  );
}
