"use client";

import { useAuth } from "@/hooks/use-auth";
import { useGetUser } from "@/hooks/use-get-user";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function PersonalData() {
  const { user } = useAuth();
  const query = useGetUser({ id: user?.id });
  const data = query.data;
  const { push } = useRouter();

  return (
    <div className="mt-10 flex flex-col items-center gap-[18px]">
      <div className="relative flex h-[150px] w-[150px] items-center justify-center md:h-[200px] md:w-[200px]">
        {data?.image ? (
          <Image
            src={data.image}
            alt="Foto do perfil"
            fill
            className="object-cover"
          />
        ) : (
          <div className="text-lg text-white">foto</div>
        )}
      </div>

      <div className="flex flex-col items-center gap-[10px]">
        <div className="text-4xl font-bold text-white">{data?.name}</div>
        <div className="text-lg text-white">{data?.email}</div>
      </div>

      <button
        className="h-[40px] w-[120px] rounded-xl border bg-white/10 text-white transition-colors hover:bg-white/20 md:h-[49px] md:w-[141px]"
        onClick={() => push("/my-account/edit-profile")}
      >
        Editar Perfil
      </button>
    </div>
  );
}
