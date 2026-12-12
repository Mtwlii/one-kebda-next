import { RESTAURANT } from './config';
import { MENU, findItem } from './menu';
import type {
  CartLine,
  CartSelection,
  FulfilmentMode,
  LineGroup,
  MenuItem,
  Totals,
} from './types';

/**
 * Pure cart operations. No React, no storage, no DOM: the reducer and the
 * unit tests both use these functions directly.
 */

export function lineKey(itemId: string, selection: CartSelection = {}): string {
  return `${itemId}|${selection.option ?? ''}|${selection.bread ?? ''}`;
}

export function unitPrice(item: MenuItem, option?: string | null): number {
  if (item.kind === 'single') return item.price;
  const match = item.options.find((candidate) => candidate.label === option);
  return match ? match.price : item.options[0].price;
}

export function addLine(
  lines: readonly CartLine[],
  item: MenuItem,
  categoryId: string,
  selection: CartSelection = {},
): CartLine[] {
  const key = lineKey(item.id, selection);
  const existing = lines.find((line) => line.key === key);

  if (existing) {
    return lines.map((line) =>
      line.key === key ? { ...line, quantity: line.quantity + 1 } : line,
    );
  }

  const line: CartLine = {
    key,
    itemId: item.id,
    categoryId,
    name: item.name,
    option: selection.option ?? null,
    bread: selection.bread ?? null,
    unitPrice: unitPrice(item, selection.option),
    quantity: 1,
  };
  return [...lines, line];
}

export function changeQuantity(
  lines: readonly CartLine[],
  key: string,
  delta: number,
): CartLine[] {
  return lines.flatMap((line) => {
    if (line.key !== key) return [line];
    const quantity = line.quantity + delta;
    return quantity > 0 ? [{ ...line, quantity }] : [];
  });
}

export function removeLine(lines: readonly CartLine[], key: string): CartLine[] {
  return lines.filter((line) => line.key !== key);
}

export function itemCount(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function subtotal(lines: readonly CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}

export function deliveryFee(mode: FulfilmentMode): number {
  if (!RESTAURANT.delivery.enabled || mode !== 'delivery') return 0;
  return RESTAURANT.delivery.fee;
}

export function totals(lines: readonly CartLine[], mode: FulfilmentMode): Totals {
  const sub = subtotal(lines);
  const fee = deliveryFee(mode);
  return { subtotal: sub, fee, total: sub + fee };
}

/** The "delivery not included" line, only while the fee is zero. */
export function deliveryNote(mode: FulfilmentMode): string {
  if (!RESTAURANT.delivery.enabled || mode !== 'delivery') return '';
  if (RESTAURANT.delivery.fee > 0) return '';
  return RESTAURANT.delivery.note;
}

function extras(line: CartLine): string[] {
  return [line.option, line.bread].filter((value): value is string => Boolean(value));
}

/** Cart line text: "كبدة بالردة - وسط 100 جرام · فينو" */
export function lineLabel(line: CartLine): string {
  const parts = extras(line);
  return parts.length > 0 ? `${line.name} - ${parts.join(' · ')}` : line.name;
}

/** Message line text: "كبدة بالردة (وسط 100 جرام · فينو)" */
export function lineLabelForMessage(line: CartLine): string {
  const parts = extras(line);
  return parts.length > 0 ? `${line.name} (${parts.join(' · ')})` : line.name;
}

/** Groups cart lines by category, in menu order, for the WhatsApp message. */
export function groupLines(lines: readonly CartLine[]): LineGroup[] {
  return MENU.flatMap((category) => {
    const categoryLines = lines.filter((line) => line.categoryId === category.id);
    return categoryLines.length > 0
      ? [{ categoryId: category.id, title: category.title, lines: categoryLines }]
      : [];
  });
}

/**
 * Rebuilds a saved order into cart lines, dropping anything that no longer
 * exists on the menu so a menu change can never break the "order again" flow.
 */
export function restoreLines(saved: readonly CartLine[]): CartLine[] {
  return saved.flatMap((line) => {
    const found = findItem(line.itemId);
    if (!found) return [];
    const quantity = Math.max(1, Math.floor(line.quantity));
    return [{ ...line, name: found.item.name, quantity }];
  });
}
