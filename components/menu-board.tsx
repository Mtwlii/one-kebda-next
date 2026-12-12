'use client';

import { MENU } from '@/lib/menu';
import type { MenuItem } from '@/lib/types';
import { useOrder } from './order-provider';
import styles from './menu-board.module.css';

/** The whole menu: one card per category, one row per item. */
export function MenuBoard() {
  return (
    <main id="menu" className={styles.board} aria-label="المنيو">
      {MENU.map((category) => (
        <section key={category.id} id={`sec-${category.id}`} className={styles.card}>
          <div className={styles.head}>
            <h2 className={styles.ribbon}>
              <span>{category.title}</span>
            </h2>
          </div>
          {category.note ? <p className={styles.note}>{category.note}</p> : null}
          <ul className={styles.items}>
            {category.items.map((item) => (
              <li key={item.id}>
                <ItemRow item={item} categoryId={category.id} bread={category.bread} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

type ItemRowProps = {
  item: MenuItem;
  categoryId: string;
  bread?: readonly string[];
};

function ItemRow({ item, categoryId, bread }: ItemRowProps) {
  const { addItem, openPicker } = useOrder();

  const priceLabel =
    item.kind === 'single' ? String(item.price) : item.options.map((option) => option.price).join(' / ');

  const needsChoices = item.kind === 'sized' || Boolean(bread);

  return (
    <button
      type="button"
      className={styles.item}
      onClick={() => {
        if (needsChoices) openPicker(item, categoryId, bread);
        else addItem(item, categoryId);
      }}
      aria-label={`أضف ${item.name}`}
    >
      <span className={styles.name}>
        {item.name}
        {item.description ? <span className={styles.desc}>{item.description}</span> : null}
        {!item.description && bread ? <span className={styles.desc}>فينو أو بلدي</span> : null}
      </span>
      <span className={styles.dots} aria-hidden="true" />
      <span className={styles.price} dir="ltr">
        {priceLabel}
      </span>
      <span className={styles.add} aria-hidden="true">
        +
      </span>
    </button>
  );
}
