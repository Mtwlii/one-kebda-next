'use client';

import { formatMoney } from '@/lib/format';
import { lineLabel } from '@/lib/cart';
import { CheckoutForm } from './checkout-form';
import { OrderDone } from './order-done';
import { useOrder } from './order-provider';
import { Sheet } from './sheet';
import styles from './cart-sheet.module.css';

/**
 * One sheet, three views: the cart, the checkout form and the "sent" screen.
 * Keeping them in one sheet is what makes the flow feel like one motion on a
 * phone instead of three page loads.
 */
export function CartSheet() {
  const {
    view,
    closeSheet,
    lines,
    count,
    totals,
    deliveryNote,
    changeQuantity,
    removeLine,
    clearCart,
    openCheckout,
  } = useOrder();

  const open = view !== 'closed';

  return (
    <Sheet open={open} onClose={closeSheet} labelledBy="sheet-title">
      {view === 'cart' ? (
        <>
          <div className={styles.head}>
            <button type="button" className={styles.iconButton} onClick={closeSheet} aria-label="إغلاق">
              ✕
            </button>
            <h3 id="sheet-title" className={styles.title}>
              السلة
            </h3>
            <button
              type="button"
              className={styles.linkButton}
              onClick={() => {
                if (lines.length === 0) return;
                if (window.confirm('تفضي السلة كلها؟')) clearCart();
              }}
            >
              فضّي السلة
            </button>
          </div>

          {lines.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon} aria-hidden="true">
                🛒
              </span>
              السلة فاضية — اختار من المنيو وابدأ
            </div>
          ) : (
            <ul className={styles.lines}>
              {lines.map((line) => (
                <li key={line.key} className={styles.line}>
                  <div className={styles.lineMain}>
                    <div className={styles.lineName}>{lineLabel(line)}</div>
                    <div className={styles.lineUnit}>
                      {line.quantity} × {formatMoney(line.unitPrice)}
                    </div>
                  </div>
                  <div className={styles.lineTotal}>{formatMoney(line.unitPrice * line.quantity)}</div>
                  <div className={styles.stepper}>
                    <button
                      type="button"
                      className={line.quantity === 1 ? styles.remove : undefined}
                      onClick={() =>
                        line.quantity === 1 ? removeLine(line.key) : changeQuantity(line.key, -1)
                      }
                      aria-label={line.quantity === 1 ? 'حذف' : 'تقليل'}
                    >
                      {line.quantity === 1 ? '🗑' : '−'}
                    </button>
                    <span>{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => changeQuantity(line.key, 1)}
                      aria-label="زيادة"
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className={styles.totals}>
            <div className={styles.row}>
              <span>المجموع</span>
              <span>{formatMoney(totals.subtotal)}</span>
            </div>
            {totals.fee > 0 ? (
              <div className={styles.row}>
                <span>التوصيل</span>
                <span>{formatMoney(totals.fee)}</span>
              </div>
            ) : null}
            <div className={`${styles.row} ${styles.grandTotal}`}>
              <span>الإجمالي</span>
              <b>{formatMoney(totals.total)}</b>
            </div>
            {deliveryNote ? <div className={styles.payNote}>{deliveryNote}</div> : null}
          </div>

          <button
            type="button"
            className={styles.primary}
            onClick={() => {
              if (count === 0) return;
              openCheckout();
            }}
          >
            متابعة الطلب
          </button>
        </>
      ) : null}

      {view === 'checkout' ? <CheckoutForm /> : null}
      {view === 'done' ? <OrderDone /> : null}
    </Sheet>
  );
}
