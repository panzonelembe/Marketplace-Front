import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Search } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { formatKz } from '../lib/format';
import { SECTORS } from '../lib/sectors';
import { cx } from '../lib/classNames';
import type { Product } from '../types';

const PLACEHOLDER_INTERVAL_MS = 3200;
const MAX_SUGGESTIONS = 5;

interface SearchCommandProps {
  value: string;
  placeholders: string[];
  suggestions: Product[];
  onChange: (value: string) => void;
  onSubmit: () => void;
  onOpenProduct: (slug: string) => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
}

export function SearchCommand({ value, placeholders, suggestions, onChange, onSubmit, onOpenProduct }: SearchCommandProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const reduce = useReducedMotion();
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const visibleSuggestions = value.trim() ? suggestions.slice(0, MAX_SUGGESTIONS) : [];
  const showList = isOpen && visibleSuggestions.length > 0;

  useEffect(() => {
    if (value || reduce || placeholders.length < 2) return;
    const timer = window.setInterval(
      () => setPlaceholderIndex((index) => (index + 1) % placeholders.length),
      PLACEHOLDER_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [value, reduce, placeholders.length]);

  useEffect(() => {
    function handleShortcut(event: globalThis.KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || isEditableTarget(event.target)) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const optionId = (index: number) => `${listboxId}-option-${index}`;

  function handleKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case 'ArrowDown':
        if (visibleSuggestions.length === 0) return;
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex((index) => (index + 1) % visibleSuggestions.length);
        break;
      case 'ArrowUp':
        if (visibleSuggestions.length === 0) return;
        event.preventDefault();
        setIsOpen(true);
        setActiveIndex((index) => (index <= 0 ? visibleSuggestions.length - 1 : index - 1));
        break;
      case 'Enter': {
        event.preventDefault();
        const active = showList ? visibleSuggestions[activeIndex] : undefined;
        if (active) {
          onOpenProduct(active.slug);
        } else {
          onSubmit();
        }
        break;
      }
      case 'Escape':
        setIsOpen(false);
        setActiveIndex(-1);
        break;
    }
  }

  return (
    <div className="relative w-full max-w-2xl">
      <div className="glass-strong flex items-center gap-3 rounded-2xl px-5 py-4 transition-shadow focus-within:shadow-[0_0_0_3px_var(--cyan-glow)]">
        <Search aria-hidden="true" className="size-5 shrink-0 text-muted" />
        <input
          id={listboxId}
          ref={inputRef}
          type="search"
          role="combobox"
          aria-label="Pesquisar soluções"
          aria-expanded={showList}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={showList && activeIndex >= 0 ? optionId(activeIndex) : undefined}
          autoComplete="off"
          value={value}
          placeholder={value ? undefined : placeholders[placeholderIndex]}
          onChange={(event) => {
            onChange(event.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={(event) => {
            if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node | null)) {
              setIsOpen(false);
              setActiveIndex(-1);
            }
          }}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 bg-transparent text-base text-text outline-none placeholder:text-muted sm:text-lg"
        />
        <kbd aria-hidden="true" className="hidden rounded-lg border border-border px-2 py-1 font-mono text-xs text-muted sm:inline-block">
          /
        </kbd>
      </div>

      <AnimatePresence>
        {showList && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-label="Sugestões de produtos"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="glass-strong absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl p-2"
          >
            {visibleSuggestions.map((product, index) => (
              <li
                key={product.id}
                id={optionId(index)}
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => onOpenProduct(product.slug)}
                className={cx(
                  'flex cursor-pointer items-center justify-between gap-4 rounded-xl px-4 py-3',
                  index === activeIndex ? 'bg-cyan-500/15' : 'hover:bg-border',
                )}
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium text-text">{product.name}</span>
                  <span className="block truncate text-sm text-muted">
                    {SECTORS[product.sector].label} · {product.platformName}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-sm text-cyan-ink">{formatKz(product.priceCents)}</span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
