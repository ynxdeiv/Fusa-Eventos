"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { Eye, EyeClosed } from "./icons";
import { Button } from "./ui/button";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "./ui/label";
import { ForgotPasswordDialog } from "./password-reset-dialog";

const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(1, "A senha é obrigatória")
});

type LoginFormType = z.infer<typeof loginSchema>;

export function LoginForm() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<LoginFormType>({
    resolver: zodResolver(loginSchema)
  });

  function handlePasswordVisible() {
    setIsPasswordVisible((prev) => !prev);
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function onSubmit(data: LoginFormType) {
    // console.log(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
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
      <ForgotPasswordDialog
        open={isForgotPasswordOpen}
        onOpenChange={setIsForgotPasswordOpen}
      />
      <div className="flex flex-col gap-1">
        <Label htmlFor="password">Sua Senha</Label>
        <div className="relative">
          <Input
            type={isPasswordVisible ? "text" : "password"}
            placeholder="********"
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

      <button
        className="font-inter self-end text-xs text-white underline"
        onClick={() => setIsForgotPasswordOpen(true)}
      >
        Esqueci a senha
      </button>

      <Button type="submit">Entrar</Button>
      <Button type="button" variant="outline">
        Cadastrar-se
      </Button>
    </form>
  );
}
