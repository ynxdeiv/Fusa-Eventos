import { orderTickets } from "@/lib/routes";
import { PurchaseRequest } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function useOrder() {
  const query = useMutation({
    mutationFn: (body: PurchaseRequest) => orderTickets(body)
  });

  return { ...query };
}
