import { useQuery } from "@tanstack/react-query";
import { getUser } from "../lib/routes";
import { User } from "../types/user";

interface UseGetUser {
  id?: string;
}

export function useGetUser({ id }: UseGetUser) {
  return useQuery<User>({
    queryKey: ["get-user", id],
    queryFn: () => getUser(id!),
    enabled: !!id,
    refetchOnWindowFocus: false,
    retry: 1
  });
}
