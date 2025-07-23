"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function Home() {
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  useEffect(() => {
    if (searchParams.get("error") === "Unauthorized") {
      toast("Você não tem permissão para acessar esta página.", {
        type: "error",
        theme: "dark",
        autoClose: 1500
      });

      replace("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <></>;
}
