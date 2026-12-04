import type { PurchaseStatus, RefusalCode } from '../types';

export type StatusTone = 'pending' | 'success' | 'danger' | 'muted';

export const PURCHASE_STATUS_LABEL: Record<PurchaseStatus, string> = {
  pending_confirmation: 'Aguarda confirmação',
  active: 'Confirmada',
  failed: 'Não confirmada',
  refused: 'Recusada',
  cancelled: 'Cancelada',
};

export const PURCHASE_STATUS_TONE: Record<PurchaseStatus, StatusTone> = {
  pending_confirmation: 'pending',
  active: 'success',
  failed: 'danger',
  refused: 'danger',
  cancelled: 'muted',
};

export const REFUSAL_MESSAGE: Record<RefusalCode, string> = {
  OUT_OF_COVERAGE: 'Este produto não chega à localização da sua conta.',
  UNPUBLISHED: 'Este produto deixou de estar publicado.',
  PRICE_CHANGED: 'O preço mudou entretanto. Reveja o pedido antes de continuar.',
  OUT_OF_STOCK: 'Este produto não tem disponibilidade neste momento.',
  INVALID_PAYLOAD: 'Os dados do pedido não são válidos.',
};

const REFUSAL_CODES: readonly string[] = [
  'OUT_OF_COVERAGE',
  'UNPUBLISHED',
  'PRICE_CHANGED',
  'OUT_OF_STOCK',
  'INVALID_PAYLOAD',
];

export function isRefusalCode(value: string | null): value is RefusalCode {
  return value !== null && REFUSAL_CODES.includes(value);
}
