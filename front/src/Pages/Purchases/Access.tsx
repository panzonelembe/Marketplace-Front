import { Head, Link, usePage } from '@inertiajs/react';
import type { PurchaseAccessProps, SharedProps } from '../../types';

export default function PurchaseAccess({ purchase }: PurchaseAccessProps) {
  const { auth } = usePage<SharedProps>().props;
  const accountName = auth?.account?.name ?? 'a sua conta';
  const isActive = purchase.status === 'active' && purchase.grant !== null;

  return (
    <>
      <Head title={`Acesso · ${purchase.product.name}`} />

      <section className="container page-section">
        <nav aria-label="Caminho" className="breadcrumb">
          <ol>
            <li>
              <Link href="/compras">As minhas compras</Link>
            </li>
            <li>
              <Link href={`/compras/${purchase.id}`}>Estado da compra</Link>
            </li>
            <li aria-current="page">Acesso</li>
          </ol>
        </nav>

        <h1 className="page-title">Acesso a {purchase.product.name}</h1>

        {isActive && purchase.grant ? (
          <section className="access-card" aria-labelledby="referencia-titulo">
            <h2 id="referencia-titulo" className="section-title">
              Referência de ativação
            </h2>
            <p className="reference-large">
              <code className="reference">{purchase.grant.reference}</code>
            </p>
            <p>
              Este acesso é partilhado por toda a conta <strong>{accountName}</strong>. Os técnicos da conta podem usar a
              mesma referência de ativação.
            </p>
          </section>
        ) : (
          <div className="callout">
            <p>Este acesso ainda não está disponível. Consulte o estado da compra para ver o próximo passo.</p>
            <Link href={`/compras/${purchase.id}`} className="button button--ghost">
              Ver estado da compra
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
