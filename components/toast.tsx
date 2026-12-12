'use client';

import { useOrder } from './order-provider';
import styles from './toast.module.css';

/** Polite live region so screen readers announce "added to cart". */
export function Toast() {
  const { toastMessage } = useOrder();

  return (
    <div
      className={`${styles.toast} ${toastMessage ? styles.visible : ''}`}
      role="status"
      aria-live="polite"
    >
      {toastMessage}
    </div>
  );
}
