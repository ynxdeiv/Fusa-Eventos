"use client";

import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "./ui/dialog";
import { Arrow } from "./icons/index";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const resetSchema = z.object({
  email: z.string().email("Por favor, insira um e-mail válido")
});

type ResetFormType = z.infer<typeof resetSchema>;

interface ForgotPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ForgotPasswordDialog({
  open,
  onOpenChange
}: ForgotPasswordDialogProps) {
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<ResetFormType>({
    resolver: zodResolver(resetSchema)
  });

  const onSubmit = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex flex-row items-center justify-between">
            <Arrow />
            <DialogTitle>Siga as etapas</DialogTitle>
          </div>
          <DialogDescription className="flex items-center justify-center text-justify">
            Insira seu e-mail para que possamos enviar um link para alterar a
            sua senha
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          <Button type="button">Cadastrar-se</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
