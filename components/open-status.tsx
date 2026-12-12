'use client';

import { useEffect, useState } from 'react';
import { RESTAURANT } from '@/lib/config';
import styles from './open-status.module.css';

function isOpenAt(date: Date): boolean {
  const hours = date.getHours() + date.getMinutes() / 60;
  const { openHour, closeHour }: { openHour: number; closeHour: number } = RESTAURANT.hours;
  if (openHour === closeHour) return true;
  return openHour < closeHour
    ? hours >= openHour && hours < closeHour
    : hours >= openHour || hours < closeHour;
}

/**
 * "مفتوح دلوقتي" / "مقفول دلوقتي".
 * The shop clock is the visitor's clock, so the value is only computed after
 * mount: the server has no reliable local time and would cause a mismatch.
 */
export function OpenStatus() {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    setOpen(isOpenAt(new Date()));
    const timer = setInterval(() => setOpen(isOpenAt(new Date())), 60_000);
    return () => clearInterval(timer);
  }, []);

  const label = open === null ? '…' : open ? 'مفتوح دلوقتي' : 'مقفول دلوقتي';

  return (
    <span className={`${styles.pill} ${open === false ? styles.closed : ''}`} role="status">
      {label}
    </span>
  );
}
