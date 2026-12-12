'use client';

import { formatMoney } from '@/lib/format';
import { useOrder } from './order-provider';
import styles from './repeat-order.module.css';

/**
 * One-tap reorder. Renders nothing until the browser holds a saved order,
 * so a first-time visitor never sees a dead action.
 */
export function RepeatOrder() {
  const { lastOrder, orderAgain } = useOrder();
  if (!lastOrder) return null;

  return (
    <div className={styles.wrap}>
      <button type="button" className={styles.button} onClick={orderAgain}>
        <span>اطلب نفس الطلب</span>
        <small>
          {lastOrder.count} أصناف · {formatMoney(lastOrder.totals.total)}
        </small>
      </button>
    </div>
  );
}
