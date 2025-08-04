// src/hooks/use-creator-stats.ts
import { getCreatorStatsFn } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { CreatorStats } from "@/types";

export function useCreatorStats() {
  const { isAuthenticated } = useAuth();

  return useQuery<CreatorStats, Error>({
    queryKey: ["creatorStats"],
    queryFn: getCreatorStatsFn,
    enabled: isAuthenticated
  });
}
