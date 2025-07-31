import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../lib/routes";

export function useGetUsers() {
  const query = useQuery({
    queryKey: ["get-users"],
    queryFn: getUsers,
    refetchOnWindowFocus: false,
    retry: 1
  });

  return { ...query };
}
