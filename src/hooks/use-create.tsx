import { useState } from "react";
import { api } from "@/lib/axios";
import { toast } from "react-toastify";

interface CreateUserData {
  name: string;
  email: string;
  age: number;
  password: string;
  image: string;
}

interface UseCreateUserReturn {
  createUser: (data: CreateUserData) => Promise<boolean>;
  loading: boolean;
}

export function useCreateUser(): UseCreateUserReturn {
  const [loading, setLoading] = useState(false);

  const createUser = async (data: CreateUserData): Promise<boolean> => {
    setLoading(true);

    try {
      await api.post("/users", data);
      toast.success("Usuário cadastrado com sucesso!");
      return true;
    } catch (error: unknown) {
      let errorMessage = "Erro ao cadastrar usuário";

      if (error && typeof error === "object" && "response" in error) {
        const apiError = error as {
          response: { data: { message?: string; error?: string } };
        };

        if (apiError.response.data?.message) {
          errorMessage = apiError.response.data.message;
        } else if (apiError.response.data?.error) {
          errorMessage = apiError.response.data.error;
        }
      }

      toast.error(errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    createUser,
    loading
  };
}
