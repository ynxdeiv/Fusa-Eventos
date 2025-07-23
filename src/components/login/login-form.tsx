"use client";

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { PasswordInput } from "../password-input";
import { useLogin } from "@/hooks/use-login";
import { Spinner } from "../ui/spinner";
import { useEffect } from "react";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { redirect } from "next/navigation";

const loginSchema = z.object({
  email: z.email("Email inválido"),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres")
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

  const { mutate, isError, isPending, isSuccess, error } = useLogin();

  function onSubmit(data: LoginFormType) {
    mutate(data);
  }

  useEffect(() => {
    const errorType: Record<number, string> = {
      401: "Credenciais inválidas",
      500: "Erro interno do servidor",
      404: "Usuario não encontrado com o e-mail informado"
    };

    if (isError) {
      toast(errorType[(error as AxiosError).status as number], {
        type: "error",
        theme: "dark"
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isError]);

  useEffect(() => {
    if (isSuccess) {
      toast("Login realizado com sucesso", {
        type: "success",
        theme: "dark"
      });
      redirect("/");
    }
  }, [isSuccess]);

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
        disabled={isPending}
        type="button"
      >
        Esqueci a senha
      </button>

      <Button type="submit" disabled={isPending}>
        {isPending ? (
          <>
            <Spinner className="text-white" />
          </>
        ) : (
          "Entrar"
        )}
      </Button>
    </form>
  );
}
