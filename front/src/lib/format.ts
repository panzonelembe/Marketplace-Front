const kzFormatter = new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA', maximumFractionDigits: 0 });
const dateFormatter = new Intl.DateTimeFormat('pt-AO', { day: '2-digit', month: 'short', year: 'numeric' });
const dateTimeFormatter = new Intl.DateTimeFormat('pt-AO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

export function formatKz(cents: number): string {
  return kzFormatter.format(cents / 100);
}

export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat('pt-AO', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
}

export function formatRating(value: number | null): string {
  return value === null ? '—' : formatNumber(value, 1);
}

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return dateTimeFormatter.format(new Date(iso));
}

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
