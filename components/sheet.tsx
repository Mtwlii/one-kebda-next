'use client';

import { useEffect, useRef } from 'react';
import styles from './sheet.module.css';

type SheetProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  size?: 'default' | 'compact';
  children: React.ReactNode;
};

/**
 * The bottom sheet used by the cart, the checkout and the item picker.
 * Handles the backdrop, Escape, focus and scroll locking in one place.
 */
export function Sheet({ open, onClose, labelledBy, size = 'default', children }: SheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    panelRef.current?.focus();
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <>
      <div
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className={`${styles.sheet} ${size === 'compact' ? styles.compact : ''} ${
          open ? styles.open : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-hidden={!open}
        tabIndex={-1}
        data-sheet-open={open ? 'true' : 'false'}
      >
        <div className={styles.handle} aria-hidden="true" />
        {children}
      </div>
    </>
  );
}
