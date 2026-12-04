import { motion, useReducedMotion } from 'motion/react';

export function LoadingScreen() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      role="status"
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      className="fixed inset-0 z-80 grid place-items-center bg-canvas"
    >
      <span className="sr-only">A carregar o marketplace</span>
      <div className="relative grid size-44 place-items-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full border border-dashed border-cyan-300/30 animate-spin-slow" />
        {!reduce && (
          <motion.span
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute top-0 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-cyan-500 shadow-[0_0_16px_var(--cyan-glow)]" />
          </motion.span>
        )}
        <motion.img
          src="/logo-square.png"
          alt=""
          initial={{ opacity: 0.6, scale: 0.96 }}
          animate={reduce ? { opacity: 1 } : { opacity: [0.6, 1, 0.6], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="size-28 rounded-2xl bg-white object-contain p-2 shadow-[0_0_60px_var(--cyan-glow)]"
        />
      </div>
    </motion.div>
  );
}
