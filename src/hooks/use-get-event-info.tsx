import { getEventsFn } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";

export function useEventData() {
  const { user, isAuthenticated } = useAuth();

  const query = useQuery({
    queryKey: ["events-data", user?.id],
    queryFn: () =>
      getEventsFn({
        userId: user.id
      }),
    enabled: isAuthenticated && !!user?.id
  });

  return {
    ...query,
    data: query.data?.data?.data ?? []
  };
}
