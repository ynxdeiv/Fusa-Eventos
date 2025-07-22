"use client";

import { useState } from "react";

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Eye, EyeClosed } from "@/components/icons/index";
import { Button } from "@/components/ui/button";

const registerSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  companyName: z.string().min(1, "O nome da empresa é obrigatório"),
  email: z.email("Email inválido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  cnpj: z.string().min(14, "CNPJ deve ter 14 dígitos").max(18, "CNPJ inválido"),
  phone: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .max(15, "Telefone muito longo")
});
type RegisterUserFormType = z.infer<typeof registerSchema>;

export function RegisterUserForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const {
    register,
    formState: { errors }
  } = useForm<RegisterUserFormType>({
    resolver: zodResolver(registerSchema)
  });

  function handlePasswordVisible() {
    setIsPasswordVisible((prev) => !prev);
  }

  return (
    <form className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Label htmlFor="name">Nome completo</Label>
        <Input
          {...register("name")}
          type="text"
          id="name"
          placeholder="Insira seu nome completo"
          aria-invalid={!!errors.name}
        />

        <Label htmlFor="email">Seu Email</Label>
        <Input
          {...register("email")}
          type="email"
          placeholder="Insira seu email aqui"
          aria-invalid={!!errors.email}
          id="email"
        />
        {errors.email && (
          <span className="text-destructive text-xs">
            {errors.email.message}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <Label htmlFor="cnpj">CNPJ</Label>
        <Input
          {...register("cnpj")}
          type="text"
          id="cnpj"
          placeholder="Insira seu CNPJ"
          aria-invalid={!!errors.cnpj}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="phone">Telefone</Label>
        <Input
          {...register("phone")}
          type="text"
          id="phone"
          placeholder="Insira seu Telefone"
          aria-invalid={!!errors.phone}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="companyName">Nome da Empresa</Label>
        <Input
          {...register("companyName")}
          type="text"
          id="companyName"
          placeholder="Insira o nome da sua empresa"
          aria-invalid={!!errors.companyName}
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="password">Sua Senha</Label>
        <div className="relative">
          <Input
            type={isPasswordVisible ? "text" : "password"}
            placeholder="Insira sua senha aqui"
            className="pr-9"
            id="password"
            {...register("password")}
            aria-invalid={!!errors.password}
          />
          <button
            type="button"
            className="absolute top-1/2 right-5 -translate-y-1/2 text-white"
            onClick={handlePasswordVisible}
          >
            {isPasswordVisible ? <EyeClosed /> : <Eye />}
          </button>

          <Label htmlFor="password">Digite Novamente</Label>
          <div className="relative">
            <Input
              type={isPasswordVisible ? "text" : "password"}
              placeholder="Digite sua senha novamente"
              className="pr-9"
              id="password"
              {...register("password")}
              aria-invalid={!!errors.password}
            />
            <button
              type="button"
              className="absolute top-1/2 right-5 -translate-y-1/2 text-white"
              onClick={handlePasswordVisible}
            >
              {isPasswordVisible ? <EyeClosed /> : <Eye />}
            </button>
          </div>
          {errors.password && (
            <span className="text-destructive text-xs">
              {errors.password.message}
            </span>
          )}
        </div>
      </div>

      <Button type="submit" variant="outline">
        Cadastrar Novo Anunciante +
      </Button>
    </form>
  );
}
