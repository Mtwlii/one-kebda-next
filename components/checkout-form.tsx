'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { formatMoney } from '@/lib/format';
import type { OrderDraft, ValidationErrors } from '@/lib/types';
import { hasErrors, normalisePhone, validateOrder } from '@/lib/validate';
import { buildOrderMessage, orderDestination } from '@/lib/whatsapp';
import { useOrder } from './order-provider';
import styles from './checkout-form.module.css';

/**
 * The checkout form. Validation, message building and the WhatsApp hand-off
 * all live in lib/; this component only owns the form state and the view.
 */
export function CheckoutForm() {
  const {
    lines,
    count,
    totals,
    deliveryNote,
    mode,
    setMode,
    customer,
    saveCustomer,
    saveLastOrder,
    forgetMe,
    openCart,
    completeOrder,
    showToast,
  } = useOrder();

  const [draft, setDraft] = useState<OrderDraft>(() => ({
    name: customer?.name ?? '',
    phone: customer?.phone ?? '',
    address: customer?.address ?? '',
    notes: '',
    mode,
  }));
  const [errors, setErrors] = useState<ValidationErrors>({});
  const formRef = useRef<HTMLFormElement>(null);

  /* Prefill from the saved customer as soon as it is read from storage. */
  useEffect(() => {
    if (!customer) return;
    setDraft((current) => ({
      ...current,
      name: current.name || customer.name,
      phone: current.phone || customer.phone,
      address: current.address || customer.address,
    }));
  }, [customer]);

  /* Keep the draft's mode in sync with the shared mode state. */
  useEffect(() => {
    setDraft((current) => ({ ...current, mode }));
  }, [mode]);

  const itemSummary = useMemo(
    () => (count === 1 ? '1 صنف' : `${count} صنف`),
    [count],
  );

  const update = (field: keyof OrderDraft) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const value = event.target.value;
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (lines.length === 0) {
      showToast('السلة فاضية');
      return;
    }

    const nextErrors = validateOrder(draft);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      const firstBad = formRef.current?.querySelector<HTMLElement>('[data-invalid="true"]');
      firstBad?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const normalised: OrderDraft = { ...draft, phone: normalisePhone(draft.phone) };
    saveCustomer({
      name: normalised.name,
      phone: normalised.phone,
      address: normalised.address,
    });
    saveLastOrder();

    const message = buildOrderMessage(lines, normalised);
    const destination = orderDestination(message);

    /* In the demo build `destination` is null: the order is shown, not sent. */
    if (destination) window.open(destination, '_blank', 'noopener');

    setDraft((current) => ({ ...current, notes: '' }));
    showToast(destination ? 'طلبك جاهز في واتساب' : 'دي نسخة تجريبية — الطلب مش اتبعت');
    completeOrder({ message, whatsappUrl: destination });
  };

  const addressLabel =
    mode === 'delivery' ? 'العنوان' : 'العنوان (اختياري – لو حابب تدلنا)';

  return (
    <div>
      <div className={styles.head}>
        <button
          type="button"
          className={styles.iconButton}
          onClick={openCart}
          aria-label="رجوع"
        >
          →
        </button>
        <h3 id="sheet-title" className={styles.title}>
          بيانات الطلب
        </h3>
        <span className={styles.spacer} />
      </div>

      <form ref={formRef} onSubmit={submit} noValidate>
        <div className={styles.field} data-invalid={Boolean(errors.name)}>
          <label htmlFor="name">الاسم</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="اسمك"
            value={draft.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name ? (
            <p id="name-error" className={styles.error}>
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className={styles.field} data-invalid={Boolean(errors.phone)}>
          <label htmlFor="phone">رقم الموبايل</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="01xxxxxxxxx"
            value={draft.phone}
            onChange={update('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone ? (
            <p id="phone-error" className={styles.error}>
              {errors.phone}
            </p>
          ) : null}
        </div>

        <fieldset className={styles.modeField}>
          <legend>طريقة الاستلام</legend>
          <div className={styles.pills}>
            <button
              type="button"
              className={`${styles.pill} ${mode === 'delivery' ? styles.pillOn : ''}`}
              aria-pressed={mode === 'delivery'}
              onClick={() => setMode('delivery')}
            >
              توصيل
            </button>
            <button
              type="button"
              className={`${styles.pill} ${mode === 'pickup' ? styles.pillOn : ''}`}
              aria-pressed={mode === 'pickup'}
              onClick={() => setMode('pickup')}
            >
              استلام من الفرع
            </button>
          </div>
        </fieldset>

        <div className={styles.field} data-invalid={Boolean(errors.address)}>
          <label htmlFor="address">{addressLabel}</label>
          <textarea
            id="address"
            name="address"
            rows={2}
            autoComplete="street-address"
            placeholder="الشارع، رقم العمارة، الدور، علامة مميزة"
            value={draft.address}
            onChange={update('address')}
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? 'address-error' : undefined}
          />
          {errors.address ? (
            <p id="address-error" className={styles.error}>
              {errors.address}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="notes">
            ملاحظات <small>(اختياري)</small>
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={2}
            placeholder="مثلاً: من غير شطة، الساندوتشات سخنة..."
            value={draft.notes}
            onChange={update('notes')}
          />
        </div>

        {customer ? (
          <p className={styles.clearRow}>
            <button type="button" className={styles.clearButton} onClick={forgetMe}>
              مسح بياناتي
            </button>
          </p>
        ) : null}

        <div className={styles.summary}>
          <div className={styles.row}>
            <span>{itemSummary}</span>
            <span>{formatMoney(totals.subtotal)}</span>
          </div>
          {totals.fee > 0 ? (
            <div className={styles.row}>
              <span>التوصيل</span>
              <span>{formatMoney(totals.fee)}</span>
            </div>
          ) : null}
          <div className={`${styles.row} ${styles.summaryTotal}`}>
            <span>الإجمالي</span>
            <b>{formatMoney(totals.total)}</b>
          </div>
          {deliveryNote ? <div className={styles.payNote}>{deliveryNote}</div> : null}
        </div>

        <button type="submit" className={styles.send}>
          إرسال الطلب على واتساب
        </button>
        <p className={styles.fine}>
          هيتفتح واتساب برسالة فيها طلبك كامل — ابعت الرسالة وخلاص.
        </p>
      </form>
    </div>
  );
}
