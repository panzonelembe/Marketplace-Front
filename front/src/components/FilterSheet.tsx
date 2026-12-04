import { Button } from './Button';
import { FilterControls, type FilterControlsProps } from './FilterBar';
import { Modal } from './Modal';

interface FilterSheetProps extends FilterControlsProps {
  open: boolean;
  resultCount: number;
  onClose: () => void;
  onReset: () => void;
}

export function FilterSheet({ open, resultCount, onClose, onReset, ...controls }: FilterSheetProps) {
  return (
    <Modal open={open} title="Filtros" variant="sheet" onClose={onClose}>
      <FilterControls {...controls} />
      <div className="mt-6 flex items-center gap-3">
        <Button variant="ghost" onClick={onReset}>
          Limpar tudo
        </Button>
        <Button className="flex-1 px-4 whitespace-nowrap" onClick={onClose}>
          Ver {resultCount} {resultCount === 1 ? 'produto' : 'produtos'}
        </Button>
      </div>
    </Modal>
  );
}
