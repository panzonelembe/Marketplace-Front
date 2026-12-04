import { CircleCheck } from 'lucide-react';
import { useState } from 'react';
import { AppLink } from '../../components/AppLink';
import { buttonStyles, Button } from '../../components/Button';
import { Confetti } from '../../components/Confetti';
import { CoverageMap } from '../../components/CoverageMap';
import { Modal } from '../../components/Modal';
import { ProductCard } from '../../components/ProductCard';
import { ProductCover } from '../../components/ProductCover';
import { PurchasePanel, type CoverageStatus } from '../../components/PurchasePanel';
import { RatingStars } from '../../components/RatingStars';
import { ReviewsSection } from '../../components/ReviewsSection';
import { formatKz } from '../../lib/format';
import { SECTORS } from '../../lib/sectors';
import type { CatalogShowProps } from '../../types';

type BuyStep = 'closed' | 'confirm' | 'success';

export default function CatalogShow({
  product,
  provinces,
  account,
  sectorPeers,
  boughtTogether,
  onBuy,
  onNotifyWhenCovered,
}: CatalogShowProps) {
  const [quantity, setQuantity] = useState(1);
  const [buyStep, setBuyStep] = useState<BuyStep>('closed');
  const [notified, setNotified] = useState(false);

  const coverage: CoverageStatus =
    account === null ? 'unknown' : product.provinceIds.includes(account.provinceId) ? 'covered' : 'blocked';
  const totalCents = product.priceCents * quantity;
  const related = boughtTogether.length > 0 ? boughtTogether : sectorPeers;
  const relatedTitle = boughtTogether.length > 0 ? 'Costumam ser comprados juntos' : 'Do mesmo sector';
  const SectorIcon = SECTORS[product.sector].icon;

  function confirmPurchase() {
    onBuy({ productId: product.id, quantity });
    setBuyStep('success');
  }

  function notifyWhenCovered() {
    onNotifyWhenCovered(product.id);
    setNotified(true);
  }

  return (
    <div className="flex flex-col gap-20 pb-28 lg:pb-0">
      <nav aria-label="Caminho de navegação">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <AppLink href="/" className="underline-offset-4 hover:text-text hover:underline">
              Catálogo
            </AppLink>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-text">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-12">
          <header className="flex flex-col gap-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-border">
              <ProductCover sector={product.sector} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge tone-info">{product.platformName}</span>
              <span className="badge tone-muted">{product.type}</span>
              <span className="badge tone-muted">
                <SectorIcon aria-hidden="true" className="size-3.5" />
                {SECTORS[product.sector].label}
              </span>
              {product.featured && <span className="badge tone-sun shine-sweep">Em destaque</span>}
              {product.isNew && <span className="badge tone-info">Novo</span>}
            </div>
            <h1 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight font-semibold text-text">{product.name}</h1>
            <RatingStars average={product.ratingAverage} count={product.ratingCount} />
            <p className="text-lg leading-relaxed text-muted">{product.summary}</p>
            <p className="max-w-3xl leading-relaxed text-text/90">{product.description}</p>
          </header>

          <section aria-labelledby="includes-title" className="glass rounded-3xl p-6">
            <h2 id="includes-title" className="font-display text-xl font-semibold text-text">
              O que inclui
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {product.includes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text">
                  <CircleCheck aria-hidden="true" className="ink-ok mt-0.5 size-5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="specs-title" className="flex flex-col gap-4">
            <h2 id="specs-title" className="font-display text-xl font-semibold text-text">
              Especificações
            </h2>
            <dl className="glass divide-y divide-border overflow-hidden rounded-3xl">
              {product.specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[1fr_1.2fr] gap-4 px-6 py-4">
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="font-mono text-sm text-text">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <ReviewsSection
            distribution={product.ratingDistribution}
            average={product.ratingAverage}
            count={product.ratingCount}
            reviews={product.reviews}
          />

          {related.length > 0 && (
            <section aria-labelledby="related-title" className="flex flex-col gap-6">
              <h2 id="related-title" className="font-display text-2xl font-semibold text-text">
                {relatedTitle}
              </h2>
              <ul className="grid gap-6 sm:grid-cols-3">
                {related.slice(0, 3).map((item) => (
                  <li key={item.id}>
                    <ProductCard product={item} accountProvinceId={account?.provinceId ?? null} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-28">
          <PurchasePanel
            product={product}
            quantity={quantity}
            coverage={coverage}
            notified={notified}
            onQuantityChange={setQuantity}
            onBuy={() => setBuyStep('confirm')}
            onNotify={notifyWhenCovered}
          />
          <section aria-labelledby="coverage-title" className="glass rounded-3xl p-6">
            <h2 id="coverage-title" className="font-display text-lg font-semibold text-text">
              Cobertura em Angola
            </h2>
            <p className="mt-1 mb-5 text-sm text-muted">Províncias onde este produto está disponível.</p>
            <CoverageMap
              provinces={provinces}
              coveredIds={product.provinceIds}
              accountProvinceId={account?.provinceId ?? null}
            />
          </section>
        </aside>
      </div>

      <div className="glass-strong fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-2xl p-3 lg:hidden">
        <div className="min-w-0">
          <p className="text-xs text-muted">Total</p>
          <p className="truncate font-mono text-lg font-semibold text-text">{formatKz(totalCents)}</p>
        </div>
        <Button disabled={coverage !== 'covered'} onClick={() => setBuyStep('confirm')}>
          Comprar
        </Button>
      </div>

      <Modal
        open={buyStep !== 'closed'}
        title={buyStep === 'success' ? 'Pedido enviado' : 'Confirmar compra'}
        onClose={() => setBuyStep('closed')}
      >
        {buyStep === 'confirm' ? (
          <div className="flex flex-col gap-6">
            <dl className="grid gap-3 rounded-2xl border border-border p-5">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Produto</dt>
                <dd className="text-right font-medium text-text">{product.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Quantidade</dt>
                <dd className="font-mono text-text">{quantity}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted">Total</dt>
                <dd className="font-mono text-lg font-semibold text-text">{formatKz(totalCents)}</dd>
              </div>
            </dl>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button className="flex-1" onClick={confirmPurchase}>
                Confirmar compra
              </Button>
              <Button variant="ghost" onClick={() => setBuyStep('closed')}>
                Cancelar
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative flex flex-col items-center gap-5 overflow-hidden py-6 text-center">
            <Confetti />
            <span className="tone-ok grid size-16 place-items-center rounded-full border">
              <CircleCheck aria-hidden="true" className="size-8" />
            </span>
            <p className="font-display text-2xl font-semibold text-text">A aguardar confirmação da plataforma</p>
            <p className="max-w-sm text-muted">
              O pedido de {product.name} foi enviado à plataforma {product.platformName}. Acompanhe o estado em As minhas compras.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <AppLink href="/compras" className={buttonStyles({ variant: 'primary' })}>
                Ver as minhas compras
              </AppLink>
              <Button variant="ghost" onClick={() => setBuyStep('closed')}>
                Continuar a explorar
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
