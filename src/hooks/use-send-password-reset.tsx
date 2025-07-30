import { sendPasswordResetEmailFn } from "@/lib/routes";
import { useMutation } from "@tanstack/react-query";

export function useSendPasswordReset() {
  const query = useMutation({
    mutationFn: (email: string) => sendPasswordResetEmailFn(email)
  });

  return { ...query };
}
