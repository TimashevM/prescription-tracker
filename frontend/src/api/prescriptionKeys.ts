export const prescriptionKeys = {
    all: ['prescriptions'] as const,
    list: () => [...prescriptionKeys.all, 'list'] as const,
    detail: (id: number) => [...prescriptionKeys.all, 'deatail', id] as const,
}