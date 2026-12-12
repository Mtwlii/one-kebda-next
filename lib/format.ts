import { RESTAURANT } from './config';

/** 50 -> "50 ج.م". Kept in one place so the currency never drifts. */
export function formatMoney(value: number): string {
  return `${value} ${RESTAURANT.currency}`;
}
