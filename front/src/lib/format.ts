const DATE_TIME_FORMATTER = new Intl.DateTimeFormat('pt-AO', { dateStyle: 'medium', timeStyle: 'short' });

export function formatMoney(amount: number, currency: string): string {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDateTime(isoDate: string): string {
  return DATE_TIME_FORMATTER.format(new Date(isoDate));
}

export function formatRatingAverage(average: number): string {
  return average.toFixed(1).replace('.', ',');
}
