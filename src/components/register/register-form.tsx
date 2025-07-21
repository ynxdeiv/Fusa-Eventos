"use client";

import { useState } from "react";

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Eye, EyeClosed } from "../icons";
import { Button } from "../ui/button";

const registerSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  email: z.email("Email inválido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres")
});

type RegisterFormType = z.infer<typeof registerSchema>;

interface RegisterFormProps {
  handleOpenPasswordResetDialog?: () => void;
}

export function RegisterForm({}: RegisterFormProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const {
    register,
    formState: { errors }
  } = useForm<RegisterFormType>({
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

      <Button type="button" variant="outline">
        Cadastrar-se
      </Button>
    </form>
  );
}
