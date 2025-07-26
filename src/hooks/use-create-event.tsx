import { createEventFn } from "@/lib/routes";
import { CreateEventBody } from "@/types";
import { useMutation } from "@tanstack/react-query";

export function useCreateEvent() {
  const { mutate, isError, isPending, isSuccess, error } = useMutation({
    mutationFn: (body: CreateEventBody) => createEventFn(body)
  });

  return { mutate, isError, isPending, isSuccess, error };
}
