import { type Prescription  } from "../../types/prescriptions";
import styles from './index.module.css'

interface PrescriptionCardProps {
  prescription: Prescription;
  onDelete: (prescription: Prescription) => void;
}

export function PrescriptionCard({ prescription, onDelete }: PrescriptionCardProps) {
  return (
    <article className={`${styles.card} ${(Date.parse(prescription.expiration_date) < Date.now()) ? styles.done : ""}`}>
      <div className={styles.content}>
        <div className={styles.title}>{prescription.medication_name}</div>
        <div className={styles.info}>Срок: {prescription.duration} дней</div>
        <div className={styles.info}>Истекает: {prescription.expiration_date}</div>
        <div className={styles.meta}>
          <span className={styles.date}>
            {new Date(prescription.created_at).toLocaleDateString("ru-RU")}
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.actionButton} ${styles.danger}`}
          onClick={() => onDelete(prescription)}
          aria-label="Удалить"
          title="Удалить"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18" />
            <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
          </svg>
        </button>
      </div>
    </article>
  );
}