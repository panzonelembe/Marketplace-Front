import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AppLink } from '../../components/AppLink';
import { Button, buttonStyles } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { formatDateTime } from '../../lib/format';
import type { PurchaseAccessProps } from '../../types';

const COPY_FEEDBACK_MS = 2000;

const ACTIVATION_STEPS = [
  'Abra o portal da plataforma parceira.',
  'Introduza o código de ativação ou o endereço de acesso.',
  'Confirme que o acesso fica partilhado com a sua conta.',
];

export default function PurchaseAccess({ purchase, accountName }: PurchaseAccessProps) {
  const [copied, setCopied] = useState(false);
  const feedbackTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(feedbackTimer.current), []);

  const isActive = purchase.status === 'active' && purchase.accessUrl !== null;

  async function copyAccessUrl() {
    if (!purchase.accessUrl) return;
    try {
      await navigator.clipboard.writeText(purchase.accessUrl);
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
  }

  return (
    <div className="flex flex-col gap-10">
      <nav aria-label="Caminho de navegação">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <AppLink href="/compras" className="underline-offset-4 hover:text-text hover:underline">
              As minhas compras
            </AppLink>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-text">
            Acesso
          </li>
        </ol>
      </nav>

      <header className="flex flex-col gap-4">
        <p className="eyebrow">{purchase.platformName}</p>
        <h1 className="font-display text-4xl font-semibold text-text sm:text-5xl">Acesso a {purchase.productName}</h1>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={purchase.status} />
          {purchase.activatedAt && <span className="text-sm text-muted">Ativada em {formatDateTime(purchase.activatedAt)}</span>}
        </div>
      </header>

      {isActive ? (
        <section aria-labelledby="access-title" className="glass-strong grid gap-8 rounded-3xl p-6 sm:p-8">
          <h2 id="access-title" className="font-display text-xl font-semibold text-text">
            Ativação concluída
          </h2>

          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted">Código de ativação</p>
            <p className="font-mono text-2xl font-semibold tracking-wider text-text">{purchase.activationCode ?? '—'}</p>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted">Endereço de acesso</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <code className="min-w-0 flex-1 truncate rounded-2xl border border-border bg-surface-strong px-4 py-3 font-mono text-sm text-text">
                {purchase.accessUrl}
              </code>
              <Button variant="secondary" onClick={copyAccessUrl}>
                <motion.span
                  key={copied ? 'copied' : 'idle'}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex"
                >
                  {copied ? <Check aria-hidden="true" className="size-4 ink-ok" /> : <Copy aria-hidden="true" className="size-4" />}
                </motion.span>
                {copied ? 'Copiado' : 'Copiar endereço'}
              </Button>
            </div>
            <span role="status" className="sr-only">
              {copied ? 'Endereço copiado' : ''}
            </span>
          </div>

          <ol className="grid gap-3 border-t border-border pt-6">
            {ACTIVATION_STEPS.map((step, index) => (
              <li key={step} className="flex gap-3 text-sm text-muted">
                <span className="font-mono text-cyan-ink">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>

          <p className="text-sm text-muted">
            Acesso partilhado por toda a conta <span className="font-medium text-text">{accountName}</span>.
          </p>
        </section>
      ) : (
        <section className="glass flex flex-col gap-4 rounded-3xl p-6">
          <p className="text-text">Este acesso ainda não está disponível.</p>
          <p className="text-sm text-muted">Consulte o estado da compra para acompanhar a confirmação da plataforma.</p>
          <div>
            <AppLink href="/compras" className={buttonStyles({ variant: 'secondary' })}>
              Ver as minhas compras
            </AppLink>
          </div>
        </section>
      )}
    </div>
  );
}
