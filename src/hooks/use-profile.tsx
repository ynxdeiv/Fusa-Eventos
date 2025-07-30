import { getProfileFn } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";

export function useProfile() {
  const query = useQuery({
    queryKey: ["profile"],
    queryFn: getProfileFn,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    refetchOnMount: true
  });

  return { ...query };
}
