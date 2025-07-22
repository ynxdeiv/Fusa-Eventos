"use client";

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { PasswordInput } from "../password-input";

const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(1, "A senha é obrigatória")
});

type LoginFormType = z.infer<typeof loginSchema>;

interface LoginFormProps {
  handleOpenPasswordResetDialog?: () => void;
}

export function LoginForm({ handleOpenPasswordResetDialog }: LoginFormProps) {
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<LoginFormType>({
    resolver: zodResolver(loginSchema)
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function onSubmit(data: LoginFormType) {
    // console.log(data);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 pb-12"
    >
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
        <Label htmlFor="password">Sua Senha</Label>
        <PasswordInput
          error={!!errors.password}
          {...register("password")}
          id="password"
        />
        {errors.password && (
          <span className="text-destructive text-xs">
            {errors.password.message}
          </span>
        )}
      </div>

      <button
        className="font-inter self-end text-xs text-white underline"
        onClick={handleOpenPasswordResetDialog}
      >
        Esqueci a senha
      </button>

      <Button type="submit">Entrar</Button>
    </form>
  );
}
