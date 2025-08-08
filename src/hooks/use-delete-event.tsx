import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteEventFn } from "@/lib/routes";
import { toast } from "react-toastify";

export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteEventFn(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events-data"] });
      toast("Evento deletado com sucesso!", {
        autoClose: 1500,
        theme: "dark",
        type: "success"
      });
    },
    onError: () => {
      toast("Erro ao deletar o evento!", {
        autoClose: 1500,
        theme: "dark",
        type: "error"
      });
    }
  });
}
