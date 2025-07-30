import { getEventsFn } from "@/lib/routes";
import { GetEventParams } from "@/types";
import { useQuery } from "@tanstack/react-query";

interface UseGetEventProps {
  params?: GetEventParams;
}

export function useGetDisabledEvents({ params }: UseGetEventProps) {
  const query = useQuery({
    queryKey: ["search-events-disabled", params?.page],
    queryFn: () =>
      getEventsFn({
        ...params,
        active: false
      }),
    refetchOnWindowFocus: false,
    retry: 2
  });

  return { ...query, data: query.data?.data };
}
