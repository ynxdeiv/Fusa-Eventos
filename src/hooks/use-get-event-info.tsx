import { getEventsFn } from "@/lib/routes";

import { useQuery } from "@tanstack/react-query";

export function useEventData() {
  const query = useQuery({
    queryKey: ["events-data"],
    queryFn: getEventsFn
  });

  return {
    ...query,
    data: query.data?.data
  };
}
