import { Link } from '@inertiajs/react';
import type { Paginated } from '../types';

type PaginationData = Pick<Paginated<unknown>, 'current_page' | 'last_page' | 'prev_page_url' | 'next_page_url'>;

export function Pagination({ current_page, last_page, prev_page_url, next_page_url }: PaginationData) {
  if (last_page <= 1) {
    return null;
  }

  return (
    <nav aria-label="Paginação" className="pagination">
      {prev_page_url ? (
        <Link href={prev_page_url} className="button button--ghost" preserveScroll>
          Anterior
        </Link>
      ) : (
        <span className="button button--ghost" aria-disabled="true">
          Anterior
        </span>
      )}
      <p className="pagination__status">
        Página {current_page} de {last_page}
      </p>
      {next_page_url ? (
        <Link href={next_page_url} className="button button--ghost" preserveScroll>
          Seguinte
        </Link>
      ) : (
        <span className="button button--ghost" aria-disabled="true">
          Seguinte
        </span>
      )}
    </nav>
  );
}
