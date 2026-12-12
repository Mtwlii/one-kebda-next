import { RESTAURANT } from '@/lib/config';
import styles from './footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.name}>
        {RESTAURANT.name} — {RESTAURANT.nameEn}
      </p>
      <p className={styles.note}>
        الأسعار بالجنيه المصري · الطلب بيتم عن طريق واتساب — مفيش تسجيل ولا دفع أونلاين.
      </p>
      <p className={styles.credit}>
        <span>تصميم وتطوير: </span>
        <a href="https://github.com/Mtwlii" target="_blank" rel="noopener noreferrer">
          متولي محمد
        </a>
      </p>
    </footer>
  );
}
