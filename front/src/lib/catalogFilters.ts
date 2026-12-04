import type { Product, ProductType, SectorId } from '../types';
import { normalizeText } from './format';

export type SortOption = 'relevance' | 'price' | 'rating';

export interface CatalogFilterState {
  query: string;
  sector: SectorId | 'all';
  type: ProductType | 'all';
  provinceId: number | 'all';
  minRating: number;
  sort: SortOption;
}

export const DEFAULT_FILTERS: CatalogFilterState = {
  query: '',
  sector: 'all',
  type: 'all',
  provinceId: 'all',
  minRating: 0,
  sort: 'relevance',
};

function sortProducts(products: Product[], sort: SortOption): Product[] {
  const sorted = [...products];
  switch (sort) {
    case 'price':
      return sorted.sort((a, b) => a.priceCents - b.priceCents);
    case 'rating':
      return sorted.sort((a, b) => (b.ratingAverage ?? -1) - (a.ratingAverage ?? -1));
    case 'relevance':
      return sorted.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || (b.ratingAverage ?? 0) - (a.ratingAverage ?? 0),
      );
  }
}

export function filterProducts(products: Product[], filters: CatalogFilterState): Product[] {
  const query = normalizeText(filters.query);
  const matches = products.filter((product) => {
    if (filters.sector !== 'all' && product.sector !== filters.sector) return false;
    if (filters.type !== 'all' && product.type !== filters.type) return false;
    if (filters.provinceId !== 'all' && !product.provinceIds.includes(filters.provinceId)) return false;
    if (filters.minRating > 0 && (product.ratingAverage ?? 0) < filters.minRating) return false;
    if (query && !normalizeText(`${product.name} ${product.summary} ${product.platformName}`).includes(query)) {
      return false;
    }
    return true;
  });
  return sortProducts(matches, filters.sort);
}

export function countActiveFilters(filters: CatalogFilterState): number {
  return [
    filters.sector !== 'all',
    filters.type !== 'all',
    filters.provinceId !== 'all',
    filters.minRating > 0,
  ].filter(Boolean).length;
}
