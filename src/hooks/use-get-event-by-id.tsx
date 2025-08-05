import { getEventsFn } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";

interface UseGetEventByIdProps {
  id: string;
}

export function useGetEventById({ id }: UseGetEventByIdProps) {
  const query = useQuery({
    queryKey: ["get-event-by-id", id],
    queryFn: () => getEventsFn({ id }),
    refetchOnWindowFocus: false,
    retry: 2,
    enabled: !!id
  });

  return { ...query, data: query.data?.data };
}
