import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

const PIECE_COLORS = ['#29B6E0', '#FFB020', '#6C5CE7', '#22C55E'];
const PIECE_COUNT = 36;

interface Piece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  drift: number;
  rotate: number;
  color: string;
}

export function Confetti() {
  const reduce = useReducedMotion();
  const [pieces] = useState<Piece[]>(() =>
    Array.from({ length: PIECE_COUNT }, (_, id) => ({
      id,
      left: Math.random() * 100,
      delay: Math.random() * 0.4,
      duration: 1.8 + Math.random() * 1.2,
      drift: (Math.random() - 0.5) * 120,
      rotate: Math.random() * 720,
      color: PIECE_COLORS[id % PIECE_COLORS.length],
    })),
  );

  if (reduce) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className="absolute top-0 block h-2.5 w-1.5 rounded-sm"
          style={{ left: `${piece.left}%`, backgroundColor: piece.color }}
          initial={{ y: -20, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: 380, x: piece.drift, rotate: piece.rotate, opacity: [1, 1, 0] }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}
