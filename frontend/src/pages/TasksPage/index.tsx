import { useState } from "react";
import { AppLayout } from "../../layouts/AppLayout";
import { Button } from "../../components/Button";
import { Modal } from "../../components/Modal";
import { Spinner } from "../../components/Spinner";
import { EmptyState } from "../../components/EmptyState";
import { ErrorBanner } from "../../components/ErrorBanner";
import styles from "./index.module.css";
import { prescriptionsApi } from "../../api/tasks";
import { usePrescriptions } from "../../api/usePrescriptions";
import type { Prescription, PrescriptionCreate } from "../../types/prescriptions";
import { PrescriptionForm } from "../../components/PrescriptionForm";
import { PrescriptionList } from "../../components/PrescriptionList";

type ModalState =
  | { type: "none" }
  | { type: "add" }
  | { type: "delete"; prescription: Prescription };

export function TasksPage() {
  const [error, setError] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({ type: "none" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    data: prescriptions = [],
    isLoading,
    refetch,
  } = usePrescriptions();

  const closeModal = () => setModal({ type: "none" });

  const handleCreateP = async (data: PrescriptionCreate) => {
    setIsSubmitting(true);
    try {
      await prescriptionsApi.create(data);
      refetch();
      closeModal();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось создать запись рецепта");
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleDelete = async (prescription: Prescription) => {
    setIsSubmitting(true);
    try {
      await prescriptionsApi.remove(prescription.id);
      refetch();
      closeModal();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось удалить рецепт");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppLayout
      actions={
        <div className={styles.newTaskButton}>
          <Button onClick={() => setModal({ type: "add" })}>
            + Новый Рецепт
          </Button>
        </div>
      }
    >

      {error && <ErrorBanner message={error} onRetry={refetch} />}

      {isLoading ? (
        <Spinner />
      ) : prescriptions.length === 0 ? (
        <EmptyState
          title="Рецептов нет"
          description="Добавьте первый рецепт"
          action={
            <Button onClick={() => setModal({ type: "add" })}>
              + Новый Рецепт
            </Button>
          }
        />
      ) : (
        <PrescriptionList
          prescriptions={prescriptions}
          onDelete={(prescription) => setModal({ type: "delete", prescription })}
        />
      )}

      <Modal
        open={modal.type === "add"}
        title="Новый рецепт"
        onClose={closeModal}
      >
        <PrescriptionForm
          submitLabel="Создать"
          onSubmit={handleCreateP}
          onCancel={closeModal}
          isSubmitting={isSubmitting}
        />
      </Modal>

      <Modal
        open={modal.type === "delete"}
        title="Удалить рецепт?"
        onClose={closeModal}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>
              Отмена
            </Button>
            <Button
              variant="danger"
              onClick={() => modal.type === "delete" && handleDelete(modal.prescription)}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Удаление..." : "Удалить"}
            </Button>
          </>
        }
      >
        {modal.type === "delete" && (
          <p className={styles.deleteText}>
            Рецепт <strong>«{modal.prescription.medication_name}»</strong> будет удален без
            возможности восстановления.
          </p>
        )}
      </Modal>
    </AppLayout>
  );
}