"use client";

import { Button } from "@/components/ui/button";
import {
  DialogClose,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";

export function SentResetPasswordDialogContent() {
  return (
    <>
      <DialogHeader className="xs:mb-0 mb-5">
        <DialogTitle className="text-4xl">Muito Bem!</DialogTitle>

        <DialogDescription>
          Enviamos um e-mail para que você possa redefinir a sua senha,
          verifique suas caixa de entrada e a caixa de Spam
        </DialogDescription>
      </DialogHeader>

      <DialogClose asChild className="mb-10">
        <Button>Confirmar</Button>
      </DialogClose>
    </>
  );
}
