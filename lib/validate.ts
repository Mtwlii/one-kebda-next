import type { OrderDraft, ValidationErrors } from './types';

const ARABIC_DIGITS: Record<string, string> = {
  '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
  '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
};

const MOBILE = /^01[0125]\d{8}$/;

/**
 * Accepts what customers actually type: Arabic-Indic digits, +20 prefixes,
 * spaces and dashes, or a number without the leading zero.
 */
export function normalisePhone(value: string): string {
  let digits = value
    .replace(/[٠-٩]/g, (digit) => ARABIC_DIGITS[digit] ?? digit)
    .replace(/[^0-9+]/g, '');

  if (/^\+?20\d{10}$/.test(digits)) digits = `0${digits.replace(/^\+?20/, '')}`;
  else if (/^1[0125]\d{8}$/.test(digits)) digits = `0${digits}`;

  return digits;
}

export const MESSAGES = {
  name: 'اكتب اسمك عشان نعرف ننادي عليك',
  phone: 'رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 010 أو 011 أو 012 أو 015',
  address: 'اكتب العنوان بالتفصيل عشان الطلب يوصلك',
} as const;

export function validateOrder(draft: OrderDraft): ValidationErrors {
  const errors: ValidationErrors = {};

  if (draft.name.trim().length < 2) errors.name = MESSAGES.name;
  if (!MOBILE.test(normalisePhone(draft.phone))) errors.phone = MESSAGES.phone;
  if (draft.mode === 'delivery' && draft.address.trim().length < 6) {
    errors.address = MESSAGES.address;
  }

  return errors;
}

export function hasErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
