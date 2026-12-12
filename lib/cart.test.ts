import { describe, expect, it } from 'vitest';
import {
  addLine,
  changeQuantity,
  groupLines,
  itemCount,
  lineLabel,
  removeLine,
  restoreLines,
  totals,
} from './cart';
import { MENU, findItem } from './menu';
import type { CartLine, MenuItem } from './types';

const sandwich = findItem('sandwiches-kebda-iskandarani')!.item;
const sized = findItem('orders-kebda-barda')!.item;

function add(items: { item: MenuItem; categoryId: string; option?: string; bread?: string }[]) {
  return items.reduce<CartLine[]>(
    (lines, entry) =>
      addLine(lines, entry.item, entry.categoryId, {
        option: entry.option ?? null,
        bread: entry.bread ?? null,
      }),
    [],
  );
}

describe('cart lines', () => {
  it('merges the same item with the same choices', () => {
    const lines = add([
      { item: sandwich, categoryId: 'sandwiches', bread: 'فينو' },
      { item: sandwich, categoryId: 'sandwiches', bread: 'فينو' },
    ]);

    expect(lines).toHaveLength(1);
    expect(lines[0]?.quantity).toBe(2);
  });

  it('keeps a different bread on its own line', () => {
    const lines = add([
      { item: sandwich, categoryId: 'sandwiches', bread: 'فينو' },
      { item: sandwich, categoryId: 'sandwiches', bread: 'بلدي' },
    ]);

    expect(lines).toHaveLength(2);
    expect(itemCount(lines)).toBe(2);
  });

  it('prices a sized item from the chosen option', () => {
    const lines = add([{ item: sized, categoryId: 'orders', option: 'كبير 200 جرام' }]);
    expect(lines[0]?.unitPrice).toBe(100);
  });

  it('drops the line when the quantity reaches zero', () => {
    const lines = add([{ item: sandwich, categoryId: 'sandwiches', bread: 'فينو' }]);
    const key = lines[0]!.key;

    expect(changeQuantity(lines, key, -1)).toHaveLength(0);
    expect(removeLine(lines, key)).toHaveLength(0);
  });

  it('labels a line with its choices', () => {
    const lines = add([
      { item: sized, categoryId: 'orders', option: 'وسط 100 جرام' },
    ]);
    expect(lineLabel(lines[0]!)).toBe('كبدة بالردة - وسط 100 جرام');
  });
});

describe('totals', () => {
  it('adds no fee while delivery is free and hides it on pickup', () => {
    const lines = add([{ item: sandwich, categoryId: 'sandwiches', bread: 'فينو' }]);

    expect(totals(lines, 'delivery')).toEqual({ subtotal: 30, fee: 0, total: 30 });
    expect(totals(lines, 'pickup')).toEqual({ subtotal: 30, fee: 0, total: 30 });
  });
});

describe('restoreLines', () => {
  it('drops items that are no longer on the menu', () => {
    const stale = [
      {
        key: 'gone||',
        itemId: 'no-such-item',
        categoryId: 'sandwiches',
        name: 'قديم',
        option: null,
        bread: null,
        unitPrice: 10,
        quantity: 1,
      },
    ] as const;

    expect(restoreLines(stale)).toHaveLength(0);
  });
});

describe('groupLines', () => {
  it('groups in menu order, not insertion order', () => {
    const lines = add([
      { item: findItem('boxes-single')!.item, categoryId: 'boxes' },
      { item: sandwich, categoryId: 'sandwiches', bread: 'فينو' },
    ]);

    const groups = groupLines(lines);
    expect(groups.map((group) => group.categoryId)).toEqual(['sandwiches', 'boxes']);
    expect(groups.map((group) => group.title)).toEqual([
      MENU[0]!.title,
      MENU.find((category) => category.id === 'boxes')!.title,
    ]);
  });
});
