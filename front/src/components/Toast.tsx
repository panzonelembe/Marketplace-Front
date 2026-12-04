import { AnimatePresence, motion } from 'motion/react';
import { CircleCheck, CircleX, Info, TriangleAlert, X, type LucideIcon } from 'lucide-react';
import { cx } from '../lib/classNames';

export const TOAST_DURATION_MS = 5000;

export type ToastTone = 'success' | 'info' | 'warning' | 'danger';

export interface ToastInput {
  title: string;
  description?: string;
  tone: ToastTone;
}

export interface ToastMessage extends ToastInput {
  id: number;
}

const TONE: Record<ToastTone, { Icon: LucideIcon; className: string }> = {
  success: { Icon: CircleCheck, className: 'ink-ok' },
  info: { Icon: Info, className: 'ink-info' },
  warning: { Icon: TriangleAlert, className: 'ink-warn' },
  danger: { Icon: CircleX, className: 'ink-danger' },
};

interface ToastStackProps {
  toasts: ToastMessage[];
  onDismiss: (id: number) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-70 flex flex-col items-stretch gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastCard({ toast, onDismiss }: { toast: ToastMessage; onDismiss: (id: number) => void }) {
  const { Icon, className } = TONE[toast.tone];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      className="glass pointer-events-auto relative w-full overflow-hidden rounded-2xl p-4 sm:w-96"
    >
      <div className="flex items-start gap-3">
        <Icon aria-hidden="true" className={cx('mt-0.5 size-5 shrink-0', className)} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-text">{toast.title}</p>
          {toast.description && <p className="mt-0.5 text-sm text-muted">{toast.description}</p>}
        </div>
        <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Fechar notificação" className="icon-button">
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-cyan-500"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: TOAST_DURATION_MS / 1000, ease: 'linear' }}
      />
    </motion.div>
  );
}
