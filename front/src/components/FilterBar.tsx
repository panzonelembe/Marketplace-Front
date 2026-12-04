import { AnimatePresence, motion } from 'motion/react';
import { LayoutGrid, List, SlidersHorizontal, X, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { countActiveFilters, type CatalogFilterState, type SortOption } from '../lib/catalogFilters';
import { SECTORS } from '../lib/sectors';
import { cx } from '../lib/classNames';
import type { Province, ProductType, SectorId } from '../types';
import { Button } from './Button';

export type ViewMode = 'grid' | 'list';

export interface FilterControlsProps {
  filters: CatalogFilterState;
  sectors: SectorId[];
  types: ProductType[];
  provinces: Province[];
  onChange: (patch: Partial<CatalogFilterState>) => void;
}

const SORT_LABELS: Record<SortOption, string> = {
  relevance: 'Relevância',
  price: 'Preço (menor primeiro)',
  rating: 'Melhor avaliados',
};

const RATING_OPTIONS = [
  { value: 0, label: 'Qualquer avaliação' },
  { value: 3, label: '3 estrelas ou mais' },
  { value: 4, label: '4 estrelas ou mais' },
];

export function FilterControls({ filters, sectors, types, provinces, onChange }: FilterControlsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <SelectField id="filter-sector" label="Sector" value={filters.sector} onChange={(value) => onChange({ sector: value as SectorId | 'all' })}>
        <option value="all">Todos os sectores</option>
        {sectors.map((sector) => (
          <option key={sector} value={sector}>
            {SECTORS[sector].label}
          </option>
        ))}
      </SelectField>

      <SelectField id="filter-type" label="Tipo de produto" value={filters.type} onChange={(value) => onChange({ type: value as ProductType | 'all' })}>
        <option value="all">Todos os tipos</option>
        {types.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </SelectField>

      <SelectField
        id="filter-province"
        label="Província"
        value={String(filters.provinceId)}
        onChange={(value) => onChange({ provinceId: value === 'all' ? 'all' : Number(value) })}
      >
        <option value="all">Todo o país</option>
        {provinces.map((province) => (
          <option key={province.id} value={province.id}>
            {province.name}
          </option>
        ))}
      </SelectField>

      <SelectField id="filter-rating" label="Avaliação mínima" value={String(filters.minRating)} onChange={(value) => onChange({ minRating: Number(value) })}>
        {RATING_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectField>

      <SelectField id="filter-sort" label="Ordenar" value={filters.sort} onChange={(value) => onChange({ sort: value as SortOption })}>
        {(Object.keys(SORT_LABELS) as SortOption[]).map((sort) => (
          <option key={sort} value={sort}>
            {SORT_LABELS[sort]}
          </option>
        ))}
      </SelectField>
    </div>
  );
}

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}

function SelectField({ id, label, value, onChange, children }: SelectFieldProps) {
  return (
    <label htmlFor={id} className="flex min-w-0 flex-col gap-1.5 text-sm font-medium text-muted">
      {label}
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className="input-base h-12 truncate font-normal">
        {children}
      </select>
    </label>
  );
}

interface FilterBarProps extends FilterControlsProps {
  view: ViewMode;
  resultCount: number;
  onViewChange: (view: ViewMode) => void;
  onReset: () => void;
  onOpenSheet: () => void;
}

export function FilterBar({ view, resultCount, onViewChange, onReset, onOpenSheet, ...controls }: FilterBarProps) {
  const activeCount = countActiveFilters(controls.filters);

  return (
    <div className="sticky top-24 z-30">
      <div className="glass-strong flex flex-col gap-4 rounded-3xl p-4 backdrop-blur-xl sm:p-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted" aria-live="polite">
            <motion.span key={resultCount} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="inline-block font-mono text-base font-semibold text-text">
              {resultCount}
            </motion.span>{' '}
            {resultCount === 1 ? 'produto encontrado' : 'produtos encontrados'}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={onOpenSheet} className="lg:hidden">
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              Filtros{activeCount > 0 && ` (${activeCount})`}
            </Button>
            <div role="group" aria-label="Modo de visualização" className="glass flex rounded-full p-1">
              <ViewToggle label="Ver em grelha" icon={LayoutGrid} active={view === 'grid'} onClick={() => onViewChange('grid')} />
              <ViewToggle label="Ver em lista" icon={List} active={view === 'list'} onClick={() => onViewChange('list')} />
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <FilterControls {...controls} />
        </div>

        <ActiveFilterPills filters={controls.filters} provinces={controls.provinces} onChange={controls.onChange} onReset={onReset} />
      </div>
    </div>
  );
}

function ViewToggle({ label, icon: Icon, active, onClick }: { label: string; icon: LucideIcon; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={cx('grid size-10 place-items-center rounded-full transition-colors', active ? 'bg-cyan-500 text-navy-950' : 'text-muted hover:text-text')}
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}

interface ActiveFilterPillsProps {
  filters: CatalogFilterState;
  provinces: Province[];
  onChange: (patch: Partial<CatalogFilterState>) => void;
  onReset: () => void;
}

function ActiveFilterPills({ filters, provinces, onChange, onReset }: ActiveFilterPillsProps) {
  const pills: { key: string; label: string; onRemove: () => void }[] = [];

  if (filters.sector !== 'all') {
    pills.push({ key: 'sector', label: `Sector: ${SECTORS[filters.sector].label}`, onRemove: () => onChange({ sector: 'all' }) });
  }
  if (filters.type !== 'all') {
    pills.push({ key: 'type', label: `Tipo: ${filters.type}`, onRemove: () => onChange({ type: 'all' }) });
  }
  if (filters.provinceId !== 'all') {
    const province = provinces.find((item) => item.id === filters.provinceId);
    pills.push({ key: 'province', label: `Província: ${province?.name ?? ''}`, onRemove: () => onChange({ provinceId: 'all' }) });
  }
  if (filters.minRating > 0) {
    pills.push({ key: 'rating', label: `Mínimo ${filters.minRating} estrelas`, onRemove: () => onChange({ minRating: 0 }) });
  }

  if (pills.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <AnimatePresence initial={false}>
        {pills.map((pill) => (
          <motion.button
            key={pill.key}
            layout
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={pill.onRemove}
            aria-label={`Remover filtro ${pill.label}`}
            className="chip chip-active"
          >
            {pill.label}
            <X aria-hidden="true" className="size-3.5" />
          </motion.button>
        ))}
      </AnimatePresence>
      <button type="button" onClick={onReset} className="ml-1 text-sm font-medium text-cyan-ink underline-offset-4 hover:underline">
        Limpar tudo
      </button>
    </div>
  );
}
