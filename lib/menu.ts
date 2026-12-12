import type { MenuCategory } from './types';

/**
 * The menu, transcribed from the printed menu.
 *
 * Prices are in EGP. A category with `bread` asks the customer for a bread
 * type before an item can be added; sized items open a size sheet instead.
 * `as const satisfies` keeps the literals narrow and still type-checks the shape.
 */
export const MENU: readonly MenuCategory[] = [
  {
    id: 'sandwiches',
    title: 'ساندوتشات واحد كبدة',
    note: 'فينو و بلدي',
    bread: ['فينو', 'بلدي'],
    items: [
      { kind: 'single', id: 'sandwiches-kebda-iskandarani', name: 'كبدة اسكندراني', price: 30 },
      { kind: 'single', id: 'sandwiches-sogok-iskandarani', name: 'سجق اسكندراني', price: 30 },
      { kind: 'single', id: 'sandwiches-sogok-grill', name: 'سجق جريل', price: 30 },
      { kind: 'single', id: 'sandwiches-kebda-barda', name: 'كبدة بالردة', price: 30 },
      { kind: 'single', id: 'sandwiches-kebda-sogok', name: 'كبدة و سجق', price: 30 },
      { kind: 'single', id: 'sandwiches-sausage', name: 'سوسيس', price: 30 },
      {
        kind: 'sized',
        id: 'sandwiches-kofta',
        name: 'كفتة',
        options: [
          { label: 'عادي', price: 40 },
          { label: 'كبير', price: 50 },
        ],
      },
      { kind: 'single', id: 'sandwiches-shish', name: 'شيش طاووق', price: 45 },
      { kind: 'single', id: 'sandwiches-strips', name: 'استربس', price: 30 },
      { kind: 'single', id: 'sandwiches-cordon-bleu', name: 'كوردن بلو', price: 30 },
      { kind: 'single', id: 'sandwiches-pane', name: 'بانيه', price: 30 },
      { kind: 'single', id: 'sandwiches-fries', name: 'بطاطس', price: 15 },
      { kind: 'single', id: 'sandwiches-fries-syrian', name: 'بطاطس سوري', price: 40 },
    ],
  },
  {
    id: 'hawawshi',
    title: 'الحواوشي',
    items: [
      { kind: 'single', id: 'hawawshi-meat', name: 'حواوشي لحمة', price: 50 },
      { kind: 'single', id: 'hawawshi-meat-mozzarella', name: 'حواوشي لحمة موزريلا', price: 60 },
      { kind: 'single', id: 'hawawshi-pizza-face', name: 'حواوشي وش بيتزا', price: 60 },
      { kind: 'single', id: 'hawawshi-sausage', name: 'حواوشي سجق', price: 50 },
      { kind: 'single', id: 'hawawshi-sausage-mozzarella', name: 'حواوشي سجق موزريلا', price: 60 },
    ],
  },
  {
    id: 'half-box',
    title: 'بوكس النص ½',
    items: [
      {
        kind: 'single',
        id: 'half-box-single',
        name: 'بوكس النص',
        price: 100,
        description: '٥ نص كبدة اسكندراني + بطاطس',
      },
    ],
  },
  {
    id: 'orders',
    title: 'الطلبات',
    items: [
      {
        kind: 'sized',
        id: 'orders-kebda-iskandarani',
        name: 'كبدة اسكندراني',
        options: [
          { label: 'وسط 100 جرام', price: 50 },
          { label: 'كبير 200 جرام', price: 100 },
        ],
      },
      {
        kind: 'sized',
        id: 'orders-kebda-barda',
        name: 'كبدة بالردة',
        options: [
          { label: 'وسط 100 جرام', price: 50 },
          { label: 'كبير 200 جرام', price: 100 },
        ],
      },
      {
        kind: 'sized',
        id: 'orders-kebda-grill',
        name: 'كبدة جريل',
        options: [
          { label: 'وسط 100 جرام', price: 50 },
          { label: 'كبير 200 جرام', price: 100 },
        ],
      },
      {
        kind: 'sized',
        id: 'orders-kebda-sogok',
        name: 'كبدة و سجق',
        options: [
          { label: 'وسط 100 جرام', price: 50 },
          { label: 'كبير 200 جرام', price: 100 },
        ],
      },
      {
        kind: 'sized',
        id: 'orders-sogok-iskandarani',
        name: 'سجق اسكندراني',
        options: [
          { label: 'وسط 100 جرام', price: 50 },
          { label: 'كبير 200 جرام', price: 100 },
        ],
      },
      {
        kind: 'sized',
        id: 'orders-sogok-grill',
        name: 'سجق جريل',
        options: [
          { label: 'وسط 100 جرام', price: 50 },
          { label: 'كبير 200 جرام', price: 100 },
        ],
      },
      {
        kind: 'sized',
        id: 'orders-kofta',
        name: 'كفتة',
        options: [
          { label: 'وسط 100 جرام', price: 75 },
          { label: 'كبير 200 جرام', price: 140 },
        ],
      },
    ],
  },
  {
    id: 'boxes',
    title: 'بوكسات',
    items: [
      { kind: 'single', id: 'boxes-single', name: 'بوكس السنجل', price: 130, description: '2 كبدة – 1 كفتة – 1 حواوشي' },
      { kind: 'single', id: 'boxes-double', name: 'بوكس الدبل', price: 250, description: '3 كبدة – 2 كفتة – 2 حواوشي' },
      { kind: 'single', id: 'boxes-group', name: 'بوكس الشلة', price: 470, description: '4 كبدة – 3 كفتة – 3 حواوشي – 4 سجق' },
    ],
  },
  {
    id: 'pasta-red',
    title: 'مكرونة ريد صوص',
    items: [
      { kind: 'single', id: 'pasta-red-plain', name: 'سادة', price: 35 },
      { kind: 'single', id: 'pasta-red-kebda-iskandarani', name: 'كبدة اسكندراني', price: 65 },
      { kind: 'single', id: 'pasta-red-kebda-sogok', name: 'كبدة و سجق', price: 65 },
      { kind: 'single', id: 'pasta-red-sogok-iskandarani', name: 'سجق اسكندراني', price: 65 },
      { kind: 'single', id: 'pasta-red-sogok-grill', name: 'سجق جريل', price: 70 },
      { kind: 'single', id: 'pasta-red-strips', name: 'استربس', price: 75 },
      { kind: 'single', id: 'pasta-red-cordon-bleu', name: 'كوردن بلو', price: 75 },
      { kind: 'single', id: 'pasta-red-pane', name: 'بانيه', price: 75 },
      { kind: 'single', id: 'pasta-red-kofta', name: 'كفتة', price: 90 },
    ],
  },
  {
    id: 'pasta-white',
    title: 'مكرونة وايت صوص',
    items: [
      { kind: 'single', id: 'pasta-white-plain', name: 'سادة', price: 50 },
      { kind: 'sized', id: 'pasta-white-pane', name: 'بانيه', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 75 }] },
      { kind: 'sized', id: 'pasta-white-strips', name: 'استربس', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 80 }] },
      { kind: 'sized', id: 'pasta-white-cordon-bleu', name: 'كوردن بلو', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 80 }] },
      { kind: 'sized', id: 'pasta-white-korsi', name: 'كرسي', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 75 }] },
      { kind: 'single', id: 'pasta-white-shish', name: 'شيش طاووق', price: 100 },
      { kind: 'sized', id: 'pasta-white-sausage', name: 'سوسيس', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 75 }] },
      { kind: 'sized', id: 'pasta-white-sogok-grill', name: 'سجق جريل', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 75 }] },
      { kind: 'sized', id: 'pasta-white-sogok-iskandarani', name: 'سجق اسكندراني', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 75 }] },
      { kind: 'sized', id: 'pasta-white-kebda-iskandarani', name: 'كبدة اسكندراني', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 75 }] },
      { kind: 'sized', id: 'pasta-white-kebda-sogok', name: 'كبدة و سجق', options: [{ label: 'صغير', price: 50 }, { label: 'كبير', price: 75 }] },
      { kind: 'sized', id: 'pasta-white-kofta', name: 'كفتة', options: [{ label: 'صغير', price: 65 }, { label: 'كبير', price: 100 }] },
    ],
  },
  {
    id: 'meals',
    title: 'وجبات',
    note: 'مكرونة وايت صوص + بطاطس + مخلل',
    items: [
      { kind: 'single', id: 'meals-kebda-iskandarani', name: 'كبدة اسكندراني', price: 90 },
      { kind: 'single', id: 'meals-kebda-grill', name: 'كبدة جريل', price: 100 },
      { kind: 'single', id: 'meals-sogok-iskandarani', name: 'سجق اسكندراني', price: 90 },
      { kind: 'single', id: 'meals-sogok-grill', name: 'سجق جريل', price: 95 },
      { kind: 'single', id: 'meals-shish', name: 'شيش', price: 120 },
      { kind: 'single', id: 'meals-kofta', name: 'كفتة', price: 120 },
      { kind: 'single', id: 'meals-strips', name: 'استربس', price: 120 },
      { kind: 'single', id: 'meals-pane', name: 'بانيه', price: 95 },
      { kind: 'single', id: 'meals-cordon-bleu', name: 'كوردن بلو', price: 95 },
    ],
  },
  {
    id: 'extras',
    title: 'اضافات',
    items: [
      { kind: 'single', id: 'extras-halal-whisky', name: 'ويسكي حلال', price: 10 },
      { kind: 'sized', id: 'extras-fries-pack', name: 'باكت بطاطس', options: [{ label: 'صغير', price: 25 }, { label: 'كبير', price: 45 }] },
      { kind: 'single', id: 'extras-fries-mozzarella', name: 'باكت بطاطس موزريلا', price: 35 },
      { kind: 'single', id: 'extras-fries-korsi', name: 'باكت بطاطس كرسي', price: 45 },
      { kind: 'single', id: 'extras-pickles', name: 'مخلل', price: 5 },
      { kind: 'single', id: 'extras-tahini', name: 'طحينة', price: 5 },
    ],
  },
];

/** Flat lookup for the cart, which only stores ids. */
export const ITEMS_BY_ID = new Map(
  MENU.flatMap((category) =>
    category.items.map((item) => [item.id, { item, category }] as const),
  ),
);

export function findItem(itemId: string) {
  return ITEMS_BY_ID.get(itemId);
}

export function findCategory(categoryId: string) {
  return MENU.find((category) => category.id === categoryId);
}
