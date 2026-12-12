/**
 * Restaurant data. This is the only file to edit when a phone number, the
 * opening hours, the delivery note or the order number changes.
 */

export const RESTAURANT = {
  name: 'واحد كبدة',
  nameEn: 'ONE KEBDA',
  address: 'ميت غمر – شارع بورسعيد – بجوار الغول',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ONE+KEBDA+Mit+Ghamr',
  /** Numbers printed on the menu, shown in the "location" card. */
  phones: ['01060645511', '01124247717'],
  /** The number behind the "call us" button. */
  callPhone: '01124247717',
  /** Orders arrive here on WhatsApp, in international format without "+". */
  whatsapp: '201118003006',
  hours: {
    text: 'يومياً من 2 الظهر لحد 2 بعد منتصف الليل',
    /** 24h clock. close < open means the shop closes after midnight. */
    openHour: 14,
    closeHour: 2,
  },
  delivery: {
    enabled: true,
    fee: 0,
    /** Shown under the total while delivery is free of charge. */
    note: 'غير شامل التوصيل',
  },
  orderNote: 'هيتفتح واتساب برسالة فيها طلبك كامل — ابعت الرسالة وخلاص.',
  currency: 'ج.م',
} as const;

/**
 * Demo switch for the portfolio build.
 *
 * The real café number stays in RESTAURANT.whatsapp above, in one place, and
 * `DEMO.enabled` decides whether the app is allowed to use it. While the demo
 * is on, the order is formatted and shown but never handed to WhatsApp, so a
 * reviewer can press the final button without messaging the restaurant.
 */
export const DEMO = {
  enabled: true,
  banner: 'نسخة تجريبية — ده عرض للكود، والطلب مش بيتبعت لأي مكان.',
  doneNotice: 'نسخة تجريبية: الرسالة دي هي اللي كان المطعم هيستلمها، لكن مش اتبعتت ولا هتتبعت.',
} as const;

/** localStorage keys. Versioned so a shape change never reads stale data. */
export const STORAGE_KEYS = {
  cart: 'onekebda.next.cart.v1',
  customer: 'onekebda.next.customer.v1',
  lastOrder: 'onekebda.next.last-order.v1',
} as const;

export const SITE_URL = 'https://one-kebda-next.vercel.app';
