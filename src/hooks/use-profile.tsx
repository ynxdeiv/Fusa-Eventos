import { getProfileFn } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";

export function useProfile() {
  const { data, isError, isPending, isSuccess, error } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfileFn,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: true,
    refetchOnMount: true
  });

  return { data, isError, isPending, isSuccess, error };
}
