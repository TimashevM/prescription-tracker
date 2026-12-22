export interface Prescription {
    id: number;
    medication_name: string;
    duration: number;
    expiration_date: string;
    priority: number;
    created_at: string;
}
  
export interface PrescriptionCreate {
    medication_name: string;
    duration: number;
    expiration_date: string;
}