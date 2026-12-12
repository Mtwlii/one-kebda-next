/**
 * Domain types. Everything the app shares between the data layer, the
 * reducer and the UI lives here so there is a single source of truth.
 */

export type PriceOption = {
  readonly label: string;
  readonly price: number;
};

type ItemBase = {
  readonly id: string;
  readonly name: string;
  /** Optional line under the name, shown in the menu list. */
  readonly description?: string;
};

/** An item sold at one price. */
export type SinglePriceItem = ItemBase & {
  readonly kind: 'single';
  readonly price: number;
};

/** An item sold in two sizes: the customer picks one in the item sheet. */
export type SizedItem = ItemBase & {
  readonly kind: 'sized';
  readonly options: readonly [PriceOption, PriceOption, ...PriceOption[]];
};

export type MenuItem = SinglePriceItem | SizedItem;

export type MenuCategory = {
  readonly id: string;
  readonly title: string;
  /** Small line under the category title. */
  readonly note?: string;
  /** When set, every item in the category asks for a bread type first. */
  readonly bread?: readonly string[];
  readonly items: readonly MenuItem[];
};

export type FulfilmentMode = 'delivery' | 'pickup';

export type Customer = {
  readonly name: string;
  readonly phone: string;
  readonly address: string;
};

/** What the checkout form holds. */
export type OrderDraft = Customer & {
  readonly notes: string;
  readonly mode: FulfilmentMode;
};

export type CartLine = {
  /** itemId + selection, so the same item with a different bread stays separate. */
  readonly key: string;
  readonly itemId: string;
  readonly categoryId: string;
  readonly name: string;
  readonly option: string | null;
  readonly bread: string | null;
  readonly unitPrice: number;
  readonly quantity: number;
};

export type CartSelection = {
  readonly option?: string | null;
  readonly bread?: string | null;
};

export type Totals = {
  readonly subtotal: number;
  readonly fee: number;
  readonly total: number;
};

export type LineGroup = {
  readonly categoryId: string;
  readonly title: string;
  readonly lines: readonly CartLine[];
};

export type ValidationErrors = Partial<Record<'name' | 'phone' | 'address', string>>;

export type SavedOrder = {
  readonly lines: readonly CartLine[];
  readonly totals: Totals;
  readonly count: number;
  readonly placedAt: number;
};
