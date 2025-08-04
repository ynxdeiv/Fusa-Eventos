import { useQuery } from "@tanstack/react-query";
import { getCepData } from "@/lib/routes";

export function useAddressesFromCeps(ceps: string[]) {
  return useQuery({
    queryKey: ["addresses", ceps],
    queryFn: () => Promise.all(ceps.map((cep) => getCepData(cep))),
    enabled: !!ceps && ceps.length > 0
  });
}
