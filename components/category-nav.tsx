'use client';

import { useEffect, useState } from 'react';
import { MENU } from '@/lib/menu';
import styles from './category-nav.module.css';

/**
 * Sticky category chips. The active chip follows the section in view through
 * an IntersectionObserver instead of a scroll listener.
 */
export function CategoryNav() {
  const [active, setActive] = useState<string>(MENU[0]?.id ?? '');

  useEffect(() => {
    const sections = MENU.map((category) => document.getElementById(`sec-${category.id}`)).filter(
      (element): element is HTMLElement => element !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id.replace('sec-', ''));
        }
      },
      { rootMargin: '-70px 0px -65% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={styles.nav} aria-label="أقسام المنيو">
      {MENU.map((category) => (
        <a
          key={category.id}
          href={`#sec-${category.id}`}
          className={`${styles.chip} ${active === category.id ? styles.active : ''}`}
          aria-current={active === category.id ? 'true' : undefined}
        >
          {category.title}
        </a>
      ))}
    </nav>
  );
}
