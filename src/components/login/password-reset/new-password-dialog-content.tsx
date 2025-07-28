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
import { useResetPassword } from "@/hooks/use-reset-password";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

const resetSchema = z
  .object({
    password: z.string().min(8, "A senha precisa ter pelo menos 8 caracteres"),
    confirmPassword: z
      .string()
      .min(8, "A confirmação da senha precisa ter pelo menos 8 caracteres")
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem",
    path: ["confirmPassword"]
  });

type ResetFormType = z.infer<typeof resetSchema>;

interface NewPasswordDialogContentProps {
  token: string;
}

export function NewPasswordDialogContent({
  token
}: NewPasswordDialogContentProps) {
  const { push } = useRouter();

  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<ResetFormType>({
    resolver: zodResolver(resetSchema)
  });

  const {
    mutate: resetPassword,
    isPending,
    isSuccess,
    isError
  } = useResetPassword();

  const onSubmit = (data: ResetFormType) => {
    resetPassword({
      newPassword: data.password,
      token
    });
  };

  useEffect(() => {
    if (isSuccess) {
      toast("Senha alterada com sucesso!", {
        autoClose: 1500,
        theme: "dark",
        type: "success"
      });

      push("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

  useEffect(() => {
    if (isError) {
      toast("Não foi possível redefinir a senha.", {
        autoClose: 1500,
        theme: "dark",
        type: "error"
      });
    }
  }, [isError]);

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
        <Button className="mt-4 flex items-center gap-1" disabled={isPending}>
          {isPending ? <Spinner className="text-white" /> : "Confirmar"}
        </Button>
      </form>
    </>
  );
}
