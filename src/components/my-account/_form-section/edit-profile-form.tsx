"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateSchema, UpdateUserFormType } from "@/schemas/schemas";
import { TextField } from "@/components/form/text-field";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useUpdateUser } from "@/hooks/use-update-user";
import { toast } from "react-toastify";

export default function EditProfileForm() {
  const { push } = useRouter();
  const { user } = useAuth();
  const { mutate, isPending, isSuccess } = useUpdateUser();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<UpdateUserFormType>({
    resolver: zodResolver(updateSchema),
    mode: "all"
  });

  const onSubmit = (data: UpdateUserFormType) => {
    if (!user?.id) return;

    mutate({
      id: user.id,
      name: data.name,
      age: data.age,
      image: data.url
    });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Perfil atualizado com sucesso!", {
        style: {
          background: "#000",
          color: "#fff"
        }
      });
      push("/my-account");
    }
  }, [isSuccess, push]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto flex w-full max-w-full flex-col gap-4 px-4 sm:max-w-lg md:max-w-xl lg:max-w-3xl"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <TextField
          label="Nome completo"
          error={!!errors.name}
          errorMessage={errors.name?.message}
          id="name"
          {...register("name")}
          placeholder="Insira seu nome completo"
        />

        <Controller
          control={control}
          name="age"
          render={({ field }) => (
            <TextField
              label="Idade"
              error={!!errors.age}
              errorMessage={errors.age?.message}
              id="age"
              type="number"
              placeholder="Insira sua idade"
              value={field.value ?? ""}
              onChange={(e) => field.onChange(Number(e.target.value))}
            />
          )}
        />
      </div>

      <TextField
        label="Foto do perfil"
        error={!!errors.url}
        errorMessage={errors.url?.message}
        id="url"
        {...register("url")}
        placeholder="Insira a URL da imagem"
      />

      <Button
        type="submit"
        variant="default"
        disabled={isPending}
        className="text-white"
      >
        {isPending ? <Spinner /> : "Salvar alterações"}
      </Button>
    </form>
  );
}
