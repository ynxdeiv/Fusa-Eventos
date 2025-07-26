import { createClient } from "@/prismicio";
import { useQuery } from "@tanstack/react-query";

export function useCategories() {
  const client = createClient();

  function getCategories() {
    return client.getSingle("category");
  }

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["getPrismicCategories"],
    queryFn: getCategories
  });

  return {
    categories: data?.data.category,
    isLoading,
    isError,
    isSuccess
  };
}
