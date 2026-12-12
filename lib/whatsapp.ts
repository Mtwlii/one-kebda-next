import { DEMO, RESTAURANT } from './config';
import { deliveryNote, groupLines, lineLabelForMessage, totals } from './cart';
import { formatMoney } from './format';
import type { CartLine, OrderDraft } from './types';

const DIVIDER = '--------------------------';

function stamp(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `🕒 ${pad(date.getDate())}/${pad(date.getMonth() + 1)} – ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/**
 * Builds the message the shop receives. Pure: the same cart plus the same
 * draft always produce the same text, which is what the unit test pins down.
 */
export function buildOrderMessage(
  lines: readonly CartLine[],
  draft: OrderDraft,
  now: Date = new Date(),
): string {
  const out: string[] = [`*طلب جديد – ${RESTAURANT.name}*`];

  let index = 0;
  for (const group of groupLines(lines)) {
    out.push(`*${group.title}*`);
    for (const line of group.lines) {
      index += 1;
      out.push(
        `${index}. ${lineLabelForMessage(line)} × ${line.quantity} = ${formatMoney(
          line.unitPrice * line.quantity,
        )}`,
      );
    }
  }

  const orderTotals = totals(lines, draft.mode);
  out.push(DIVIDER);
  out.push(`*الإجمالي: ${formatMoney(orderTotals.total)}*`);

  const note = deliveryNote(draft.mode);
  if (note) out.push(`⚠️ ${note}`);

  out.push(DIVIDER);
  out.push(`*طريقة الاستلام:* ${draft.mode === 'delivery' ? 'توصيل' : 'استلام من الفرع'}`);
  out.push(`*الاسم:* ${draft.name}`);
  out.push(`*الموبايل:* ${draft.phone}`);
  if (draft.mode === 'delivery' && draft.address) out.push(`*العنوان:* ${draft.address}`);
  if (draft.notes) out.push(`*ملاحظات:* ${draft.notes}`);
  out.push('');
  out.push(stamp(now));

  return out.join('\n');
}

/** wa.me deep link. The shop's number is normalised to digits only. */
export function whatsappUrl(message: string, phone: string = RESTAURANT.whatsapp): string {
  const digits = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * The only place the app decides where an order goes.
 * Returns null in the demo build, which is what keeps the portfolio version
 * from ever opening a chat with the real restaurant.
 */
export function orderDestination(message: string): string | null {
  if (DEMO.enabled) return null;
  return whatsappUrl(message);
}
