"use client";

import { useForm } from "react-hook-form";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/password-input";

const resetSchema = z
  .object({
    password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres"),
    confirmPassword: z
      .string()
      .min(6, "A confirmação da senha precisa ter pelo menos 6 caracteres")
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem",
    path: ["confirmPassword"]
  });

type ResetFormType = z.infer<typeof resetSchema>;

export function NewPasswordDialogContent() {
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<ResetFormType>({
    resolver: zodResolver(resetSchema)
  });

  const onSubmit = () => {};

  return (
    <>
      <DialogHeader>
        <DialogTitle className="text-4xl">Prontinho!</DialogTitle>

        <DialogDescription>Agora nos informe sua nova senha:</DialogDescription>
      </DialogHeader>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3 pb-12"
      >
        <div className="flex flex-col gap-1">
          <Label htmlFor="password">Nova Senha</Label>
          <PasswordInput
            {...register("password")}
            error={!!errors.password}
            id="password"
          />
          {errors.password && (
            <span className="text-destructive text-xs">
              {errors.password.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <Label htmlFor="confirmPassword">Digite Novamente</Label>
          <PasswordInput
            {...register("confirmPassword")}
            error={!!errors.password}
            id="confirmPassword"
          />
          {errors.confirmPassword && (
            <span className="text-destructive text-xs">
              {errors.confirmPassword.message}
            </span>
          )}
        </div>
        <Button className="mt-4">Confirmar</Button>
      </form>
    </>
  );
}
