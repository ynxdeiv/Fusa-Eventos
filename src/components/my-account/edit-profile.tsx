"use client";
import EditProfileForm from "@/components/my-account/_form-section/edit-profile-form";
import { useAuth } from "@/hooks/use-auth";
import { useGetUser } from "@/hooks/use-get-user";
import Image from "next/image";

export default function EditProfile() {
  const { user } = useAuth();

  const query = useGetUser({ id: user?.id || "" });
  const data = query.data;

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

      <EditProfileForm />
    </div>
  );
}
