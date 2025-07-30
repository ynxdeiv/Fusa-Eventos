import { resetPasswordFn } from "@/lib/routes";
import { useMutation } from "@tanstack/react-query";

type resetPasswordValues = {
  newPassword: string;
  token: string;
};

export function useResetPassword() {
  const query = useMutation({
    mutationFn: (data: resetPasswordValues) =>
      resetPasswordFn(data.newPassword, data.token)
  });

  return { ...query };
}
