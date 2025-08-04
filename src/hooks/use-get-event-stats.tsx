import { getCreatorStatsFn } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";

import { CreatorStats } from "@/types";

export function useCreatorStats() {
  return useQuery<CreatorStats, Error>({
    queryKey: ["creatorStats"],
    queryFn: getCreatorStatsFn
  });
}
