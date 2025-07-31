import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUserByIdFn } from "@/lib/routes";
import { toast } from "react-toastify";
import { AxiosError } from "axios";

const errorType: Record<number, string> = {
  401: "Você não tem permissão para realizar essa ação.",
  403: "Você não tem permissão para realizar essa ação.",
  404: "Usuário não encontrado",
  500: "Erro interno do servidor"
};

export function useDeleteUserById() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteUserByIdFn(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-users"] });
      toast("Usuário deletado com sucesso!", {
        autoClose: 1500,
        type: "success",
        theme: "dark"
      });
    },
    onError: (error) => {
      const errorMessage = errorType[(error as AxiosError).status as number];

      toast.error(errorMessage, {
        autoClose: 1500,
        type: "error",
        theme: "dark"
      });
    }
  });
}
