import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { createUserFn } from "@/lib/routes";

const errorType: Record<number, string> = {
  400: "Dados inválidos!",
  401: "Você não tem permissão para criar um evento",
  403: "Você não tem permissão para criar um evento",
  404: "Entity not found",
  409: "Email já existe",
  500: "Erro interno do servidor"
};

export function useCreateUser() {
  const query = useMutation({
    mutationFn: createUserFn,
    onSuccess: () => {
      toast.success("Usuário cadastrado com sucesso!", {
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

  return {
    ...query
  };
}
