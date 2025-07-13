"use client";

import { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "./ui/dialog";
import { Arrow } from "./icons/index";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

interface ForgotPasswordDialogProps {
  children: ReactNode;
}

export function ForgotPasswordDialog({ children }: ForgotPasswordDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <div className="flex">
            <Arrow />
            <DialogTitle>Siga as etapas</DialogTitle>
          </div>
          <DialogDescription>
            Insira seu e-mail para que possamos enviar um link para alterar a
            sua senha
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white" htmlFor="email">
              Seu Email
            </label>
            <Input placeholder="Insira seu email aqui" />
          </div>
          <Button>Continuar</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
