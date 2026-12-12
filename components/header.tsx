import Image from 'next/image';
import { DEMO, RESTAURANT } from '@/lib/config';
import { LOGO_DATA_URI } from '@/lib/logo';
import { OpenStatus } from './open-status';
import { RepeatOrder } from './repeat-order';
import styles from './header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <Image
        className={styles.logo}
        src={LOGO_DATA_URI}
        alt={`${RESTAURANT.name} – ${RESTAURANT.nameEn}`}
        width={220}
        height={176}
        priority
        unoptimized
      />
      <p className={styles.address}>{RESTAURANT.address}</p>

      <div className={styles.badges}>
        <OpenStatus />
        <span className={`${styles.pill} ${styles.pillGhost}`}>{RESTAURANT.hours.text}</span>
      </div>

      <div className={styles.cta}>
        <a className={`${styles.button} ${styles.buttonRed}`} href="#menu">
          اطلب دلوقتي
        </a>
        <a className={`${styles.button} ${styles.buttonInk}`} href={`tel:${RESTAURANT.callPhone}`}>
          اتصل بينا
        </a>
      </div>

      {DEMO.enabled ? (
        <p className={styles.demo} role="note">
          {DEMO.banner}
        </p>
      ) : null}

      <p className={styles.hint}>
        اطلب أونلاين من هنا: اختار من المنيو، اكتب بياناتك، وخلّص طلبك من غير مكالمة.
      </p>

      <RepeatOrder />
    </header>
  );
}
