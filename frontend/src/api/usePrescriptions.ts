import { useQuery } from "@tanstack/react-query";
import { prescriptionsApi } from "./tasks"; // change the file name later
import { prescriptionKeys } from "./prescriptionKeys";

export function usePrescriptions() {
    return useQuery({
        queryKey: prescriptionKeys.list(),
        queryFn: prescriptionsApi.list,
    });
}