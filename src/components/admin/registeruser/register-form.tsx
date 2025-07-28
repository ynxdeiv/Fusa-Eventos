"use client";

import { useCreateUser } from "@/hooks/use-create";
import { cpf } from "cpf-cnpj-validator";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const registerSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  email: z.string().email("Email inválido"),
  age: z.string().min(1, "A idade é obrigatória"),
  cpf: z
    .string()
    .min(11, "CPF deve ter 11 dígitos")
    .max(14, "CPF inválido")
    .refine((value) => cpf.isValid(value), { message: "CPF inválido" }),
  phone: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .max(15, "Telefone muito longo"),
  url: z.url("Adicione uma url válida")
});

type RegisterUserFormType = z.infer<typeof registerSchema>;

export function RegisterUserForm() {
  const { createUser, loading } = useCreateUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue
  } = useForm<RegisterUserFormType>({
    resolver: zodResolver(registerSchema),
    mode: "all"
  });

  const formatCPF = (value: string) => {
    const cleanValue = value.replace(/\D/g, "");
    return cleanValue
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  };

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCPF(e.target.value);
    setValue("cpf", formatted);
  };

  const onSubmit = async (data: RegisterUserFormType) => {
    const userData = {
      name: data.name,
      email: data.email,
      age: parseInt(data.age),
      image: data.url
    };

    try {
      await createUser(userData);
      reset();
    } catch {}
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto flex w-full max-w-full flex-col gap-4 px-4 sm:max-w-lg md:max-w-xl lg:max-w-3xl"
    >
      {/* Campos organizados em grid para telas médias para cima */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1">
          <Label htmlFor="name">Nome completo</Label>
          <Input
            {...register("name")}
            id="name"
            placeholder="Insira seu nome completo"
          />
          {errors.name && (
            <span className="text-destructive text-xs">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="cpf">CPF</Label>
          <Input
            {...register("cpf")}
            id="cpf"
            placeholder="000.000.000-00"
            maxLength={14}
            onChange={handleCPFChange}
          />
          {errors.cpf && (
            <span className="text-destructive text-xs">
              {errors.cpf.message}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-1">
          <Label htmlFor="age">Idade</Label>
          <Input
            {...register("age")}
            id="age"
            type="number"
            placeholder="Insira sua idade"
          />
          {errors.age && (
            <span className="text-destructive text-xs">
              {errors.age.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="email">Seu Email</Label>
          <Input
            {...register("email")}
            id="email"
            type="email"
            placeholder="Insira seu email aqui"
          />
          {errors.email && (
            <span className="text-destructive text-xs">
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="phone">Telefone</Label>
          <Input
            {...register("phone")}
            id="phone"
            placeholder="Insira seu Telefone"
          />
          {errors.phone && (
            <span className="text-destructive text-xs">
              {errors.phone.message}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="url">Foto do perfil</Label>
        <Input
          {...register("url")}
          id="url"
          placeholder="Insira a URL da imagem"
        />
        {errors.url && (
          <span className="text-destructive text-xs">{errors.url.message}</span>
        )}
      </div>

      <Button
        type="submit"
        variant="outline"
        disabled={loading}
        className="transition-colors hover:bg-gray-100 hover:text-gray-900"
      >
        {loading ? "Cadastrando..." : "Cadastrar Novo Anunciante "}
      </Button>
    </form>
  );
}
