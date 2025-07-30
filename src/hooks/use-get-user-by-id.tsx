import { getUserByIdFn } from "@/lib/routes";
import { useQuery } from "@tanstack/react-query";

interface UseGetUserById {
  id: string | undefined;
}

export function useGetUserById({ id }: UseGetUserById) {
  const query = useQuery({
    queryKey: ["get-user-by-id"],
    queryFn: () => getUserByIdFn(id ?? ""),
    refetchOnWindowFocus: false,
    enabled: !!id,
    retry: 2
  });

  return { ...query, data: query.data?.data };
}
