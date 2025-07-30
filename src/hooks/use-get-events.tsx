import { getEventsFn } from "@/lib/routes";
import { GetEventParams } from "@/types";
import { useQuery } from "@tanstack/react-query";

interface UseGetEventProps {
  params?: GetEventParams;
}

export function useGetEvents({ params }: UseGetEventProps) {
  const query = useQuery({
    queryKey: ["search-events", params?.page],
    queryFn: () => getEventsFn(params),
    refetchOnWindowFocus: false,
    retry: 2
  });

  return { ...query, data: query.data?.data };
}
