import { updateEvent } from "@/lib/routes";
import { CreateEventBody } from "@/types";
import { useMutation } from "@tanstack/react-query";

interface MutationProps {
  id: string;
  body: CreateEventBody;
}

export function useUpdateEvent() {
  const query = useMutation({
    mutationFn: ({ body, id }: MutationProps) => updateEvent(id, body)
  });

  return { ...query };
}
