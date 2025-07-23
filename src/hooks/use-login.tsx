import { loginFn } from "@/lib/routes";
import { queryClient } from "@/providers/react-query-provider";
import { useMutation } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

type LoginVariables = {
  email: string;
  password: string;
};

export function useLogin() {
  const { mutate, isError, isPending, isSuccess, error } = useMutation({
    mutationFn: ({ email, password }: LoginVariables) =>
      loginFn(email, password),
    onSuccess: (res) => {
      const token = res.data.access_token;

      const payload = jwtDecode(token!);

      if (payload.exp) {
        const now = Math.floor(Date.now() / 1000);
        const expiresInSeconds = payload.exp - now;

        const expiresInDays = expiresInSeconds / (60 * 60 * 24);

        Cookies.set("access_token", res.data.access_token, {
          expires: expiresInDays,
          secure: true
        });

        queryClient.invalidateQueries({
          queryKey: ["profile"]
        });
      }
    }
  });

  return { mutate, isError, isPending, isSuccess, error };
}
