import { AnimatePresence, motion, type TargetAndTransition } from 'motion/react';
import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../lib/classNames';
import { useFocusTrap } from '../lib/useFocusTrap';

type ModalVariant = 'center' | 'sheet' | 'drawer';

interface ModalProps {
  open: boolean;
  title: string;
  variant?: ModalVariant;
  onClose: () => void;
  children: ReactNode;
}

const PLACEMENT: Record<ModalVariant, string> = {
  center: 'inset-x-4 top-1/2 mx-auto max-w-lg -translate-y-1/2 rounded-3xl',
  sheet: 'inset-x-0 bottom-0 max-h-[85svh] rounded-t-3xl',
  drawer: 'inset-y-0 right-0 w-[min(88vw,380px)] rounded-l-3xl',
};

const HIDDEN: Record<ModalVariant, TargetAndTransition> = {
  center: { opacity: 0, scale: 0.96, x: 0, y: 12 },
  sheet: { opacity: 1, x: 0, y: '100%' },
  drawer: { opacity: 1, x: '100%', y: 0 },
};

const VISIBLE: TargetAndTransition = { opacity: 1, scale: 1, x: 0, y: 0 };

export function Modal({ open, title, variant = 'center', onClose, children }: ModalProps) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <ModalPanel key="modal" title={title} variant={variant} onClose={onClose}>
          {children}
        </ModalPanel>
      )}
    </AnimatePresence>,
    document.body,
  );
}

interface ModalPanelProps {
  title: string;
  variant: ModalVariant;
  onClose: () => void;
  children: ReactNode;
}

function ModalPanel({ title, variant, onClose, children }: ModalPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useFocusTrap(panelRef, true, onClose);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-50 bg-navy-950/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={HIDDEN[variant]}
        animate={VISIBLE}
        exit={HIDDEN[variant]}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className={cx('glass-strong fixed z-50 flex flex-col overflow-hidden p-6', PLACEMENT[variant])}
      >
        <header className="flex items-center justify-between gap-4">
          <h2 id={titleId} className="font-display text-xl font-semibold text-text">
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Fechar" className="icon-button">
            <X aria-hidden="true" className="size-5" />
          </button>
        </header>
        <div className="mt-5 min-h-0 flex-1 overflow-y-auto">{children}</div>
      </motion.div>
    </>
  );
}
