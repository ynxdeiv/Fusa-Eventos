"use client";

import { useState } from "react";

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Eye, EyeClosed } from "@/components/icons/index";
import { Button } from "@/components/ui/button";
import { PictureButton } from "@/components/icons/index";

const registerSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  email: z.email("Email inválido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  phone: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .max(15, "Telefone muito longo")
});
type RegisterUserFormType = z.infer<typeof registerSchema>;

export function RegisterUserForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const {
    register,
    formState: { errors }
  } = useForm<RegisterUserFormType>({
    resolver: zodResolver(registerSchema),
    mode: "all"
  });

  function handlePasswordVisible() {
    setIsPasswordVisible((prev) => !prev);
  }
  function handleConfirmPasswordVisible() {
    setIsConfirmPasswordVisible((prev) => !prev);
  }

  return (
    <form className="flex w-90 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Label htmlFor="name">Nome completo</Label>
        <Input
          {...register("name")}
          type="text"
          id="name"
          placeholder="Insira seu nome completo"
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <span className="text-destructive text-xs">
            {errors.name.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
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
        <Label htmlFor="phone">Telefone</Label>
        <Input
          {...register("phone")}
          type="text"
          id="phone"
          placeholder="Insira seu Telefone"
          aria-invalid={!!errors.phone}
        />
        {errors.phone && (
          <span className="text-destructive text-xs">
            {errors.phone.message}
          </span>
        )}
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
        </div>
        {errors.password && (
          <span className="text-destructive text-xs">
            {errors.password.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="confirmPassword">Digite Novamente</Label>
        <div className="relative">
          <Input
            type={isConfirmPasswordVisible ? "text" : "password"}
            placeholder="Digite sua senha novamente"
            className="pr-9"
            id="confirmPassword"
            {...register("password")}
            aria-invalid={!!errors.password}
          />
          <button
            type="button"
            className="absolute top-1/2 right-5 -translate-y-1/2 text-white"
            onClick={handleConfirmPasswordVisible}
          >
            {isConfirmPasswordVisible ? <EyeClosed /> : <Eye />}
          </button>
        </div>
      </div>

      <div>
        <Label htmlFor="sendPicture">Foto</Label>
        <div className="relative flex w-90 flex-col items-center rounded-md border-2 border-dashed">
          <button type="button" className="flex flex-col items-center">
            <PictureButton />
            <p className="text-xs text-white">
              Clique para adicionar uma Imagem
            </p>
          </button>
        </div>
      </div>
      <Button type="submit" variant="outline">
        Cadastrar Novo Anunciante +
      </Button>
    </form>
  );
}
