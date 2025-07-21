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
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<ResetFormType>({
    resolver: zodResolver(resetSchema)
  });

  const onSubmit = () => {
    // Aqui você pode adicionar a lógica para enviar o e-mail de redefinição de senha
    // Após o envio, chama a função para mudar o conteúdo do diálogo
    handleSentPasswordResetDialog();
  };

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
        <Button>Continuar</Button>
      </form>
    </>
  );
}
