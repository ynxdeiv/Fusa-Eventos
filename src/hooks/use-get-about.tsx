import { createClient } from "@/prismicio";
import { useQuery } from "@tanstack/react-query";

export function useGetAbout() {
  const client = createClient();

  function getAbout() {
    return client.getSingle("about");
  }

  const { data, ...query } = useQuery({
    queryKey: ["get-prismic-about"],
    queryFn: getAbout
  });

  return {
    title: data?.data?.abouttitle,
    description: data?.data?.aboutdescription,
    secondDescription: data?.data?.aboutseconddescription,
    firstImage: data?.data?.aboutfirstimage,
    secondImage: data?.data?.aboutsecondimage,
    thirdImage: data?.data?.aboutthirdimage,
    ...query
  };
}
