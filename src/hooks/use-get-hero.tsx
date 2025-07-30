import { createClient } from "@/prismicio";
import { useQuery } from "@tanstack/react-query";

export function useGetHero() {
  const client = createClient();

  function getHero() {
    return client.getSingle("heropage");
  }

  const { data, ...query } = useQuery({
    queryKey: ["get-prismic-hero"],
    queryFn: getHero
  });

  return {
    title: data?.data.herotitle,
    subtitle: data?.data.herosubtitle,
    image: data?.data.heroimage,
    ...query
  };
}
