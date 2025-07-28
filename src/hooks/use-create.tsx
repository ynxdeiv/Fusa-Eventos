import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosResponse, AxiosError } from "axios";
import { toast } from "react-toastify";
import { createUserFn } from "@/lib/routes";
import { CreateUserData } from "@/types";

interface CreateUserResponse {
  message: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

interface ErrorResponse {
  message?: string;
  error?: string;
}

type CreateUserMutation = UseMutationResult<
  AxiosResponse<CreateUserResponse>,
  AxiosError<ErrorResponse>,
  CreateUserData,
  unknown
>;

export function useCreateUser(): {
  createUser: (
    data: CreateUserData
  ) => Promise<AxiosResponse<CreateUserResponse>>;
  loading: boolean;
  error: AxiosError<ErrorResponse> | null;
} {
  const mutation: CreateUserMutation = useMutation({
    mutationFn: createUserFn,
    onSuccess: () => {
      toast.success("Usuário cadastrado com sucesso!");
    },
    onError: (error: AxiosError<ErrorResponse>) => {
      let errorMessage = "Erro ao cadastrar usuário";

      if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error?.response?.data?.error) {
        errorMessage = error.response.data.error;
      }

      toast.error(errorMessage);
    }
  });

  return {
    createUser: mutation.mutateAsync,
    loading: mutation.isPending,
    error: mutation.error
  };
}
