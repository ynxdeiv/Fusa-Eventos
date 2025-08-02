import { getPlatformStatistics } from "@/lib/routes";
import { PlatformStatisticsResponse } from "@/types";
import { useQuery } from "@tanstack/react-query";

export function useGetPlatformStatistics() {
  const query = useQuery<PlatformStatisticsResponse>({
    queryKey: ["get-statistics"],
    queryFn: () => getPlatformStatistics(),
    refetchOnWindowFocus: false,
    retry: 2
  });

  return { ...query, statistics: query.data?.data };
}
