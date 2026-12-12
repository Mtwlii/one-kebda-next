'use client';

import { useState } from 'react';
import { DEMO } from '@/lib/config';
import { useOrder } from './order-provider';
import styles from './order-done.module.css';

/**
 * Shown after the order is formatted. In the demo build the message is shown
 * (and copyable) instead of being sent, so a reviewer sees the real output
 * without ever reaching the restaurant.
 */
export function OrderDone() {
  const { placedOrder, closeSheet, clearCart, openCart } = useOrder();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!placedOrder) return;
    try {
      await navigator.clipboard.writeText(placedOrder.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.done}>
      <div className={styles.icon} aria-hidden="true">
        ✓
      </div>
      <h3 id="sheet-title" className={styles.title}>
        طلبك جاهز في واتساب
      </h3>

      {DEMO.enabled ? (
        <p className={styles.demoNotice} role="note">
          {DEMO.doneNotice}
        </p>
      ) : (
        <p className={styles.body}>
          افتح واتساب وابعت الرسالة اللي فيها طلبك كله. لو مفتحش معاك، دوس الزرار التاني.
        </p>
      )}

      {placedOrder ? (
        <pre className={styles.message} dir="rtl">
          {placedOrder.message}
        </pre>
      ) : null}

      {placedOrder?.whatsappUrl ? (
        <a
          className={styles.secondary}
          href={placedOrder.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          افتح واتساب تاني
        </a>
      ) : null}

      {DEMO.enabled && placedOrder ? (
        <button type="button" className={styles.secondary} onClick={copy}>
          {copied ? 'اتنسخت ✓' : 'انسخ الرسالة'}
        </button>
      ) : null}

      <button type="button" className={styles.ghost} onClick={openCart}>
        رجوع للسلة
      </button>
      <button
        type="button"
        className={styles.ghost}
        onClick={() => {
          clearCart();
          closeSheet();
        }}
      >
        طلب جديد (فضّي السلة)
      </button>
    </div>
  );
}
