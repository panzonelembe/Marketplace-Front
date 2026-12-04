import { Head, Link, router } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import { BrandMark } from '../../components/Brand';
import { Field } from '../../components/Field';
import { Pagination } from '../../components/Pagination';
import { ProductCard } from '../../components/ProductCard';
import type { CatalogFilters, CatalogIndexProps } from '../../types';

const SEARCH_DEBOUNCE_MS = 300;

function withoutEmptyValues(filters: CatalogFilters): CatalogFilters {
  return Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== undefined && value !== ''),
  ) as CatalogFilters;
}

export default function CatalogIndex({
  products,
  sectors,
  types,
  provinces,
  filters,
  hasPurchases,
}: CatalogIndexProps) {
  const [query, setQuery] = useState(filters.q ?? '');
  const searchTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(searchTimer.current), []);

  function applyFilters(nextFilters: CatalogFilters) {
    router.get('/', withoutEmptyValues(nextFilters), {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    });
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    window.clearTimeout(searchTimer.current);
    searchTimer.current = window.setTimeout(() => applyFilters({ ...filters, q: value }), SEARCH_DEBOUNCE_MS);
  }

  function handleFilterChange(key: 'sector' | 'tipo' | 'avaliacao' | 'provincia', value: string) {
    applyFilters({ ...filters, q: query, [key]: value });
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.clearTimeout(searchTimer.current);
    applyFilters({ ...filters, q: query });
  }

  return (
    <>
      <Head title="Catálogo" />

      <section className="hero">
        <div className="container hero__inner">
          <div>
            <p className="eyebrow">Marketplace GGPEN</p>
            <h1 className="hero__title">Soluções espaciais para a sua terra, a sua empresa e a sua comunidade</h1>
            <p className="lead">
              Descubra, compare e compre produtos de observação da Terra e conectividade, com cobertura confirmada para
              a sua província.
            </p>
            {hasPurchases && (
              <Link href="/compras" className="text-link">
                Ver as minhas compras
              </Link>
            )}
          </div>
          <BrandMark className="hero__orbit" />
        </div>
      </section>

      <section className="container page-section" aria-labelledby="catalogo-titulo">
        <h2 id="catalogo-titulo" className="section-title">
          Catálogo
        </h2>

        <form role="search" className="filters" onSubmit={submitSearch}>
          <div className="filters__search">
            <Field id="filtro-pesquisa" label="Pesquisar">
              {(describedBy) => (
                <input
                  id="filtro-pesquisa"
                  type="search"
                  className="input"
                  value={query}
                  onChange={(event) => handleQueryChange(event.target.value)}
                  placeholder="Ex.: agricultura, internet"
                  autoComplete="off"
                  aria-describedby={describedBy}
                />
              )}
            </Field>
          </div>

          <Field id="filtro-sector" label="Sector">
            {() => (
              <select
                id="filtro-sector"
                className="input"
                value={filters.sector ?? ''}
                onChange={(event) => handleFilterChange('sector', event.target.value)}
              >
                <option value="">Todos os sectores</option>
                {sectors.map((sector) => (
                  <option key={sector.slug} value={sector.slug}>
                    {sector.name}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field id="filtro-tipo" label="Tipo de produto">
            {() => (
              <select
                id="filtro-tipo"
                className="input"
                value={filters.tipo ?? ''}
                onChange={(event) => handleFilterChange('tipo', event.target.value)}
              >
                <option value="">Todos os tipos</option>
                {types.map((type) => (
                  <option key={type.slug} value={type.slug}>
                    {type.name}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field id="filtro-avaliacao" label="Avaliação mínima">
            {() => (
              <select
                id="filtro-avaliacao"
                className="input"
                value={filters.avaliacao ?? ''}
                onChange={(event) => handleFilterChange('avaliacao', event.target.value)}
              >
                <option value="">Qualquer avaliação</option>
                <option value="3">3 estrelas ou mais</option>
                <option value="4">4 estrelas ou mais</option>
              </select>
            )}
          </Field>

          <Field id="filtro-provincia" label="Província">
            {() => (
              <select
                id="filtro-provincia"
                className="input"
                value={filters.provincia ?? ''}
                onChange={(event) => handleFilterChange('provincia', event.target.value)}
              >
                <option value="">Todo o país</option>
                {provinces.map((province) => (
                  <option key={province.id} value={String(province.id)}>
                    {province.name}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <button type="submit" className="button button--primary">
            Pesquisar
          </button>
        </form>

        <p className="results-count" aria-live="polite">
          {products.total} {products.total === 1 ? 'produto encontrado' : 'produtos encontrados'}
        </p>

        {products.data.length > 0 ? (
          <ul className="product-grid">
            {products.data.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <h3>Sem resultados para estes filtros</h3>
            <p>Experimente outro sector ou tipo de produto:</p>
            <ul className="chip-list">
              {sectors.map((sector) => (
                <li key={`sector-${sector.slug}`}>
                  <Link className="chip" href={`/?${new URLSearchParams({ sector: sector.slug })}`}>
                    {sector.name}
                  </Link>
                </li>
              ))}
              {types.map((type) => (
                <li key={`type-${type.slug}`}>
                  <Link className="chip" href={`/?${new URLSearchParams({ tipo: type.slug })}`}>
                    {type.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Pagination {...products} />
      </section>
    </>
  );
}
