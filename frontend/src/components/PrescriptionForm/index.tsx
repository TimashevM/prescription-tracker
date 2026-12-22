import { useState } from "react";
import { Button } from "../../components/Button";
import type { PrescriptionCreate } from "../../types/prescriptions";
import styles from "./index.module.css";

interface PrescriptionFormProps {
  initial?: Partial<PrescriptionCreate>;
  submitLabel: string;
  onSubmit: (data: PrescriptionCreate) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export function PrescriptionForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: PrescriptionFormProps) {
  const [medication_name, setName] = useState(initial?.medication_name ?? "");
  const [duration, setDuration] = useState(initial?.duration);
  const [expiration_date, setExpiration] = useState(initial?.expiration_date ?? "2026-01-01");
  const [name_error, setNameError] = useState<string | null>(null);
  const [duration_error, setDurationError] = useState<string | null>(null);

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    const trimmed = medication_name.trim();
    if (!trimmed) {
      setNameError("Наименование не может быть пустым");
      return;
    }
    if (trimmed.length > 100) {
      setNameError("Максимум 100 символов");
      return;
    }
    if (duration == null) {
      setDurationError("Укажите срок");
      return;
    }
    if (duration < 1) {
      setDurationError("Срок должен быть больше 0");
      return;
    }
    setNameError(null);
    setDurationError(null);
    onSubmit({ medication_name: trimmed, duration, expiration_date });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span className={styles.label}>Наименование</span>
        <input
          className={styles.input}
          value={medication_name}
          onChange={(e) => {
            setName(e.target.value);
            if (name_error) setNameError(null);
          }}
          placeholder="Наименование препарата"
          maxLength={100}
          autoFocus
        />
        {name_error && <span className={styles.error}>{name_error}</span>}
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Срок</span>
        <input
          className={styles.input}
          type="number"
          value={duration}
          onChange={(e) => {
            setDuration(Number(e.target.value));
            if (duration_error) setDurationError(null);
          }}
        />
        {duration_error && <span className={styles.error}>{duration_error}</span>}
      </label>

      <label className={styles.field}>
        <span className={styles.label}>Дата окончания</span>
        <input
          className={styles.input}
          type="date"
          value={expiration_date}
          onChange={(e) => setExpiration(e.target.value)}
        />
      </label>

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Сохранение..." : submitLabel}
        </Button>
      </div>
    </form>
  );
}