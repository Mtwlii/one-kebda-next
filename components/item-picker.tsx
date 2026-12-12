'use client';

import { useEffect, useState } from 'react';
import { formatMoney } from '@/lib/format';
import { useOrder } from './order-provider';
import { Sheet } from './sheet';
import styles from './item-picker.module.css';

type Choice = {
  readonly label: string;
  readonly price?: number;
};

/**
 * Collects the choices an item needs before it can be added: a size for sized
 * items, a bread for sandwich categories, or both (a sized sandwich asks for
 * the bread first, then the size). The add button stays disabled until the
 * required choices are made, and says which one is missing.
 */
export function ItemPicker() {
  const { pickerItem, closePicker, addItem } = useOrder();
  const [option, setOption] = useState<string | null>(null);
  const [bread, setBread] = useState<string | null>(null);

  /* Every time a new item is opened, the previous choices are dropped. */
  useEffect(() => {
    setOption(null);
    setBread(null);
  }, [pickerItem]);

  const item = pickerItem?.item ?? null;
  const breadChoices: readonly string[] = pickerItem?.bread ?? [];

  const needBread = breadChoices.length > 0 && !bread;
  const needSize = item?.kind === 'sized' && !option;
  const disabled = needBread || needSize;

  const addLabel = needBread ? 'اختار العيش الأول' : needSize ? 'اختار الحجم الأول' : 'أضف للسلة';

  return (
    <Sheet open={Boolean(item)} onClose={closePicker} labelledBy="picker-title" size="compact">
      {item ? (
        <>
          <h3 id="picker-title" className={styles.title}>
            {item.name}
          </h3>

          {breadChoices.length > 0 ? (
            <Group
              label="العيش"
              choices={breadChoices.map((label) => ({ label }))}
              selected={bread}
              onSelect={setBread}
            />
          ) : null}

          {item.kind === 'sized' ? (
            <Group label="الحجم" choices={item.options} selected={option} onSelect={setOption} />
          ) : null}

          <button
            type="button"
            className={styles.addButton}
            disabled={disabled}
            onClick={() => {
              if (!pickerItem) return;
              addItem(item, pickerItem.categoryId, { option, bread });
              closePicker();
            }}
          >
            {addLabel}
          </button>
        </>
      ) : null}
    </Sheet>
  );
}

type GroupProps = {
  label: string;
  choices: readonly Choice[];
  selected: string | null;
  onSelect: (value: string) => void;
};

function Group({ label, choices, selected, onSelect }: GroupProps) {
  return (
    <div className={styles.group}>
      <p className={styles.groupLabel}>{label}</p>
      <div className={styles.buttons}>
        {choices.map((choice) => {
          const isActive = selected === choice.label;
          return (
            <button
              key={choice.label}
              type="button"
              className={`${styles.choice} ${isActive ? styles.choiceActive : ''}`}
              aria-pressed={isActive}
              onClick={() => onSelect(choice.label)}
            >
              <span>{choice.label}</span>
              {typeof choice.price === 'number' ? <em>{formatMoney(choice.price)}</em> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
