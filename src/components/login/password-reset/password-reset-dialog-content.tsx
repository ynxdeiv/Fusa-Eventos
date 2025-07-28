"use client";

import { useForm } from "react-hook-form";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Arrow } from "@/components/icons";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSendPasswordReset } from "@/hooks/use-send-password-reset";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { Spinner } from "@/components/ui/spinner";

const resetSchema = z.object({
  email: z.email("Por favor, insira um e-mail válido")
});

type ResetFormType = z.infer<typeof resetSchema>;

interface ForgotPasswordDialogProps {
  handleReturnToLoginDialog: () => void;
  handleSentPasswordResetDialog: () => void;
}

export function ForgotPasswordDialogContent({
  handleReturnToLoginDialog,
  handleSentPasswordResetDialog
}: ForgotPasswordDialogProps) {
  const { mutate, isSuccess, isPending, isError } = useSendPasswordReset();

  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<ResetFormType>({
    resolver: zodResolver(resetSchema)
  });

  const onSubmit = (data: ResetFormType) => {
    mutate(data.email);
  };

  useEffect(() => {
    if (isSuccess) {
      handleSentPasswordResetDialog();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

  useEffect(() => {
    if (isError) {
      toast("Ocorreu um envio ao enviar o email de redefinição de senha", {
        autoClose: 1500,
        theme: "dark",
        type: "error"
      });
    }
  }, [isError]);

  return (
    <>
      <DialogHeader className="flex">
        <button
          className="absolute top-4 left-4"
          type="button"
          onClick={handleReturnToLoginDialog}
        >
          <Arrow />
        </button>

        <DialogTitle className="text-4xl">Siga as etapas</DialogTitle>
        <DialogDescription>
          Insira seu e-mail para que possamos enviar um link para alterar a sua
          senha
        </DialogDescription>
      </DialogHeader>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-11 pb-12"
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
        <Button className="flex items-center gap-1" disabled={isPending}>
          {isPending ? <Spinner className="text-white" /> : "Continuar"}
        </Button>
      </form>
    </>
  );
}
