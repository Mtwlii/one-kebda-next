'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import {
  addLine,
  changeQuantity as changeQuantityIn,
  deliveryNote,
  itemCount,
  removeLine as removeLineFrom,
  restoreLines,
  totals as computeTotals,
} from '@/lib/cart';
import { STORAGE_KEYS } from '@/lib/config';
import { readJson, removeKey, writeJson } from '@/lib/storage';
import type {
  CartLine,
  CartSelection,
  Customer,
  FulfilmentMode,
  MenuItem,
  SavedOrder,
  Totals,
} from '@/lib/types';

export type SheetView = 'closed' | 'cart' | 'checkout' | 'done';

/** What the finish screen needs: the formatted order and, when the demo is
 *  off, the WhatsApp link it is allowed to open. */
export type PlacedOrder = {
  readonly message: string;
  readonly whatsappUrl: string | null;
};

/** What the item sheet needs to know: the item, its category and its bread list. */
export type PickerTarget = {
  readonly item: MenuItem;
  readonly categoryId: string;
  readonly bread?: readonly string[];
};

type CartState = {
  readonly lines: readonly CartLine[];
  readonly mode: FulfilmentMode;
  readonly hydrated: boolean;
};

type CartAction =
  | { type: 'hydrate'; lines: readonly CartLine[]; mode: FulfilmentMode }
  | { type: 'add'; item: MenuItem; categoryId: string; selection: CartSelection }
  | { type: 'changeQuantity'; key: string; delta: number }
  | { type: 'remove'; key: string }
  | { type: 'setLines'; lines: readonly CartLine[] }
  | { type: 'clear' }
  | { type: 'setMode'; mode: FulfilmentMode };

const initialState: CartState = {
  lines: [],
  mode: 'delivery',
  hydrated: false,
};

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'hydrate':
      return { lines: action.lines, mode: action.mode, hydrated: true };
    case 'add':
      return {
        ...state,
        lines: addLine(state.lines, action.item, action.categoryId, action.selection),
      };
    case 'changeQuantity':
      return { ...state, lines: changeQuantityIn(state.lines, action.key, action.delta) };
    case 'remove':
      return { ...state, lines: removeLineFrom(state.lines, action.key) };
    case 'setLines':
      return { ...state, lines: action.lines };
    case 'clear':
      return { ...state, lines: [] };
    case 'setMode':
      return { ...state, mode: action.mode };
    default:
      return state;
  }
}

type OrderContextValue = {
  lines: readonly CartLine[];
  count: number;
  totals: Totals;
  deliveryNote: string;
  mode: FulfilmentMode;
  setMode: (mode: FulfilmentMode) => void;
  addItem: (item: MenuItem, categoryId: string, selection?: CartSelection) => void;
  changeQuantity: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  view: SheetView;
  openCart: () => void;
  openCheckout: () => void;
  closeSheet: () => void;
  completeOrder: (order: PlacedOrder) => void;
  placedOrder: PlacedOrder | null;
  pickerItem: PickerTarget | null;
  openPicker: (item: MenuItem, categoryId: string, bread?: readonly string[]) => void;
  closePicker: () => void;
  customer: Customer | null;
  saveCustomer: (customer: Customer) => void;
  lastOrder: SavedOrder | null;
  saveLastOrder: () => void;
  orderAgain: () => void;
  forgetMe: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [view, setView] = useState<SheetView>('closed');
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [pickerItem, setPickerItem] = useState<PickerTarget | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [lastOrder, setLastOrder] = useState<SavedOrder | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ---- read saved state once, on the client ---- */
  useEffect(() => {
    const saved = readJson<{ lines: CartLine[]; mode: FulfilmentMode } | null>(
      STORAGE_KEYS.cart,
      null,
    );
    dispatch({
      type: 'hydrate',
      lines: saved?.lines ?? [],
      mode: saved?.mode === 'pickup' ? 'pickup' : 'delivery',
    });
    setCustomer(readJson<Customer | null>(STORAGE_KEYS.customer, null));
    setLastOrder(readJson<SavedOrder | null>(STORAGE_KEYS.lastOrder, null));
  }, []);

  /* ---- persist the cart after hydration ---- */
  useEffect(() => {
    if (!state.hydrated) return;
    writeJson(STORAGE_KEYS.cart, { lines: state.lines, mode: state.mode });
  }, [state.hydrated, state.lines, state.mode]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 1800);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const totals = useMemo(() => computeTotals(state.lines, state.mode), [state.lines, state.mode]);
  const count = useMemo(() => itemCount(state.lines), [state.lines]);

  const addItem = useCallback(
    (item: MenuItem, categoryId: string, selection: CartSelection = {}) => {
      dispatch({ type: 'add', item, categoryId, selection });
      showToast('تمت الإضافة ✓');
    },
    [showToast],
  );

  const saveCustomer = useCallback((next: Customer) => {
    setCustomer(next);
    writeJson(STORAGE_KEYS.customer, next);
  }, []);

  const saveLastOrder = useCallback(() => {
    const snapshot: SavedOrder = {
      lines: state.lines,
      totals: computeTotals(state.lines, state.mode),
      count: itemCount(state.lines),
      placedAt: Date.now(),
    };
    setLastOrder(snapshot);
    writeJson(STORAGE_KEYS.lastOrder, snapshot);
  }, [state.lines, state.mode]);

  const orderAgain = useCallback(() => {
    if (!lastOrder) return;
    const lines = restoreLines(lastOrder.lines);
    if (lines.length === 0) return;
    dispatch({ type: 'setLines', lines });
    setView('cart');
    showToast('تمت الإضافة ✓');
  }, [lastOrder, showToast]);

  const forgetMe = useCallback(() => {
    setCustomer(null);
    setLastOrder(null);
    removeKey(STORAGE_KEYS.customer);
    removeKey(STORAGE_KEYS.lastOrder);
    showToast('تم مسح بياناتك من الجهاز');
  }, [showToast]);

  const value = useMemo<OrderContextValue>(
    () => ({
      lines: state.lines,
      count,
      totals,
      deliveryNote: deliveryNote(state.mode),
      mode: state.mode,
      setMode: (mode) => dispatch({ type: 'setMode', mode }),
      addItem,
      changeQuantity: (key, delta) => dispatch({ type: 'changeQuantity', key, delta }),
      removeLine: (key) => dispatch({ type: 'remove', key }),
      clearCart: () => dispatch({ type: 'clear' }),
      view,
      openCart: () => setView('cart'),
      openCheckout: () => setView('checkout'),
      closeSheet: () => setView('closed'),
      completeOrder: (order: PlacedOrder) => {
        setPlacedOrder(order);
        setView('done');
      },
      placedOrder,
      pickerItem,
      openPicker: (item, categoryId, bread) => setPickerItem({ item, categoryId, bread }),
      closePicker: () => setPickerItem(null),
      customer,
      saveCustomer,
      lastOrder,
      saveLastOrder,
      orderAgain,
      forgetMe,
      toastMessage,
      showToast,
    }),
    [
      state.lines,
      state.mode,
      count,
      totals,
      addItem,
      view,
      placedOrder,
      pickerItem,
      customer,
      saveCustomer,
      lastOrder,
      saveLastOrder,
      orderAgain,
      forgetMe,
      toastMessage,
      showToast,
    ],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used inside <OrderProvider>');
  return context;
}
