import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import type { Suggestion } from '../types';
import { SuggestionList } from './SuggestionList';

interface CoverageBlockedProps {
  productId: number;
  alternatives: Suggestion[];
}

export function CoverageBlocked({ productId, alternatives }: CoverageBlockedProps) {
  const [isRequestingAlert, setIsRequestingAlert] = useState(false);

  function requestAlert() {
    router.post(
      `/produto/${productId}/aviso`,
      {},
      {
        preserveScroll: true,
        onStart: () => setIsRequestingAlert(true),
        onFinish: () => setIsRequestingAlert(false),
      },
    );
  }

  return (
    <section className="coverage-blocked" aria-labelledby="coverage-blocked-title">
      <h2 id="coverage-blocked-title">Não entregamos na sua localização</h2>
      <p>
        Este produto ainda não chega à província associada à sua conta. Pode mudar a localização da conta ou pedir
        um aviso quando estiver disponível.
      </p>
      <div className="button-row">
        <Link href="/conta" className="button button--ghost">
          Mudar localização
        </Link>
        <button
          type="button"
          className="button button--primary"
          onClick={requestAlert}
          disabled={isRequestingAlert}
          aria-busy={isRequestingAlert}
        >
          Avisar-me
        </button>
      </div>
      <SuggestionList
        titleId="coverage-alternatives-title"
        title="Alternativas que chegam à sua localização"
        suggestions={alternatives}
      />
    </section>
  );
}
