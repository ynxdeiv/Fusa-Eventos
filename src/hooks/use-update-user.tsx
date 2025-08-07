import { useMutation } from "@tanstack/react-query";
import { updatedUser } from "@/lib/routes";
import { UpdateUser } from "@/types/user";

export function useUpdateUser() {
  return useMutation({
    mutationFn: (data: UpdateUser) => updatedUser(data)
  });
}
