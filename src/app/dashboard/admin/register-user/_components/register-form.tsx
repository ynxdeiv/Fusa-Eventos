"use client";

import { useCreateUser } from "@/hooks/use-create-user";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { registerSchema, RegisterUserFormType } from "@/schemas/schemas";
import { TextField } from "@/components/form/text-field";
import { formatCPF } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function RegisterUserForm() {
  const { push } = useRouter();
  const { mutate, isPending, isSuccess } = useCreateUser();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<RegisterUserFormType>({
    resolver: zodResolver(registerSchema),
    mode: "all"
  });

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setValue("cpf", formatted);
  };

  const onSubmit = async (data: RegisterUserFormType) => {
    const userData = {
      name: data.name,
      email: data.email,
      age: data.age,
      image: data.url
    };

    mutate(userData);
  };

  useEffect(() => {
    if (isSuccess) {
      push("/dashboard/admin");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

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
          placeholder="Insira o nome completo"
        />

        <TextField
          label="CPF"
          error={!!errors.cpf}
          errorMessage={errors.cpf?.message}
          id="cpf"
          {...register("cpf")}
          placeholder="000.000.000-00"
          maxLength={14}
          onChange={handleCPFChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Controller
          control={control}
          name="age"
          render={({ field: { value, onChange, ...rest } }) => (
            <TextField
              label="Idade"
              error={!!errors.age}
              errorMessage={errors.age?.message}
              id="age"
              type="number"
              placeholder="Insira a idade do anunciante"
              {...rest}
              value={String(value)}
              onChange={(e) => onChange(Number(e.target.value))}
            />
          )}
        />

        <TextField
          label="Email"
          error={!!errors.email}
          errorMessage={errors.email?.message}
          id="email"
          {...register("email")}
          type="email"
          placeholder="Insira o email do anunciante"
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
        variant="outline"
        disabled={isPending}
        className="hover:bg-blue transition-colors hover:text-white"
      >
        {isPending ? <Spinner /> : "Cadastrar Novo Anunciante +"}
      </Button>
    </form>
  );
}
