'use client';

import { formatMoney } from '@/lib/format';
import { useOrder } from './order-provider';
import styles from './cart-bar.module.css';

/** Sticky bar that appears once the cart has something in it. */
export function CartBar() {
  const { count, totals, openCart } = useOrder();

  if (count === 0) return null;

  return (
    <div className={styles.bar}>
      <div className={styles.info}>
        <span className={styles.count} aria-hidden="true">
          {count}
        </span>
        <div className={styles.text}>
          <strong>{formatMoney(totals.total)}</strong>
          <small>{count === 1 ? 'صنف واحد' : `${count} أصناف`}</small>
        </div>
      </div>
      <button type="button" className={styles.button} onClick={openCart}>
        عرض السلة
        <span className="visuallyHidden">، {count} أصناف</span>
      </button>
    </div>
  );
}
