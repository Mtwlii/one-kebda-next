import { describe, expect, it } from 'vitest';
import { normalisePhone, validateOrder } from './validate';
import type { OrderDraft } from './types';

const base: OrderDraft = {
  name: 'محمود',
  phone: '01118003006',
  address: 'شارع بورسعيد، عمارة 7',
  notes: '',
  mode: 'delivery',
};

describe('normalisePhone', () => {
  it('accepts Arabic-Indic digits', () => {
    expect(normalisePhone('٠١١١٨٠٠٣٠٠٦')).toBe('01118003006');
  });

  it('accepts a +20 prefix', () => {
    expect(normalisePhone('+20 111 800 3006')).toBe('01118003006');
  });

  it('adds the missing leading zero', () => {
    expect(normalisePhone('1118003006')).toBe('01118003006');
  });
});

describe('validateOrder', () => {
  it('passes a complete delivery order', () => {
    expect(validateOrder(base)).toEqual({});
  });

  it('requires a name, a mobile and an address for delivery', () => {
    const errors = validateOrder({ ...base, name: 'م', phone: '0101234', address: 'شارع' });
    expect(Object.keys(errors).sort()).toEqual(['address', 'name', 'phone']);
  });

  it('does not require an address on pickup', () => {
    expect(validateOrder({ ...base, mode: 'pickup', address: '' })).toEqual({});
  });
});
