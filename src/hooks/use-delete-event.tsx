import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteEventFn } from "@/lib/routes";

export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteEventFn(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events-data"] });
    },
    onError: () => {
      alert("Erro ao deletar evento.");
    }
  });
}
