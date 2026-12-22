import type { Prescription } from "../../types/prescriptions";
import { PrescriptionCard } from "../PrescriptionCard";
import styles from "./index.module.css";

interface PrescriptionListProps {
  prescriptions: Prescription[];
  onDelete: (prescription: Prescription) => void;
}

export function PrescriptionList({ prescriptions, onDelete }: PrescriptionListProps) {
  return (
    <div className={styles.list}>
      {prescriptions.map((prescription) => (
        <PrescriptionCard
          key={prescription.id}
          prescription={prescription}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}