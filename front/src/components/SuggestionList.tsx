import type { Suggestion } from '../types';
import { ProductCard } from './ProductCard';

interface SuggestionListProps {
  title: string;
  suggestions: Suggestion[];
  titleId: string;
}

export function SuggestionList({ title, suggestions, titleId }: SuggestionListProps) {
  if (suggestions.length === 0) {
    return null;
  }

  return (
    <section className="section" aria-labelledby={titleId}>
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      <ul className="product-grid">
        {suggestions.map((suggestion) => (
          <li key={suggestion.id}>
            <span className="reason-chip">{suggestion.reason}</span>
            <ProductCard product={suggestion} />
          </li>
        ))}
      </ul>
    </section>
  );
}
