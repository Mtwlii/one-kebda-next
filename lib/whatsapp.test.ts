import { describe, expect, it } from 'vitest';
import { addLine } from './cart';
import { findItem } from './menu';
import type { CartLine, OrderDraft } from './types';
import { DEMO } from './config';
import { buildOrderMessage, orderDestination, whatsappUrl } from './whatsapp';

const fixedDate = new Date('2026-12-12T02:39:00');

function twoItemCart(): CartLine[] {
  const sandwich = findItem('sandwiches-kebda-iskandarani')!.item;
  const sized = findItem('orders-kebda-barda')!.item;

  const withSandwich = addLine([], sandwich, 'sandwiches', { bread: 'فينو' });
  return addLine(withSandwich, sized, 'orders', { option: 'وسط 100 جرام' });
}

const deliveryDraft: OrderDraft = {
  name: 'محمود',
  phone: '01118003006',
  address: 'شارع بورسعيد، عمارة 7',
  notes: 'من غير شطة',
  mode: 'delivery',
};

describe('buildOrderMessage', () => {
  it('groups by category, numbers continuously and keeps the delivery note', () => {
    const message = buildOrderMessage(twoItemCart(), deliveryDraft, fixedDate);

    expect(message).toBe(
      [
        '*طلب جديد – واحد كبدة*',
        '*ساندوتشات واحد كبدة*',
        '1. كبدة اسكندراني (فينو) × 1 = 30 ج.م',
        '*الطلبات*',
        '2. كبدة بالردة (وسط 100 جرام) × 1 = 50 ج.م',
        '--------------------------',
        '*الإجمالي: 80 ج.م*',
        '⚠️ غير شامل التوصيل',
        '--------------------------',
        '*طريقة الاستلام:* توصيل',
        '*الاسم:* محمود',
        '*الموبايل:* 01118003006',
        '*العنوان:* شارع بورسعيد، عمارة 7',
        '*ملاحظات:* من غير شطة',
        '',
        '🕒 12/12 – 02:39',
      ].join('\n'),
    );
  });

  it('leaves out the address and the delivery note on pickup', () => {
    const message = buildOrderMessage(
      twoItemCart(),
      { ...deliveryDraft, mode: 'pickup', address: '' },
      fixedDate,
    );

    expect(message).toContain('*طريقة الاستلام:* استلام من الفرع');
    expect(message).not.toContain('العنوان');
    expect(message).not.toContain('غير شامل التوصيل');
  });
});

describe('orderDestination', () => {
  it('never opens the shop chat while the demo build is on', () => {
    expect(DEMO.enabled).toBe(true);
    expect(orderDestination('أي رسالة')).toBeNull();
  });
});

describe('whatsappUrl', () => {
  it('targets the shop number and encodes the message', () => {
    const url = whatsappUrl('مرحبا');
    expect(url.startsWith('https://wa.me/201118003006?text=')).toBe(true);
    expect(url).toContain(encodeURIComponent('مرحبا'));
  });
});
