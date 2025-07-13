"use client";

import { ReactNode, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "./ui/dialog";
import { Input } from "./ui/input";
import Link from "next/link";
import { Eye, EyeClosed } from "./icons";
import { Button } from "./ui/button";

interface LoginDialogProps {
  children: ReactNode;
}

export function LoginDialog({ children }: LoginDialogProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  function handlePasswordVisible() {
    setIsPasswordVisible((prev) => !prev);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Olá novamente!</DialogTitle>
          <DialogDescription>Acesse a sua conta:</DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white" htmlFor="email">
              Seu Email
            </label>
            <Input placeholder="Insira seu email aqui" />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-white" htmlFor="email">
              Sua Senha
            </label>
            <div className="relative">
              <Input
                type={isPasswordVisible ? "text" : "password"}
                placeholder="********"
                className="pr-9"
              />
              <button
                type="button"
                className="absolute top-1/2 right-5 -translate-y-1/2 text-white"
                onClick={handlePasswordVisible}
              >
                {isPasswordVisible ? <EyeClosed /> : <Eye />}
              </button>
            </div>
          </div>

          <Link
            className="font-inter self-end text-xs text-white underline"
            href="/forgot-password"
          >
            Esqueci a senha
          </Link>

          <Button>Entrar</Button>
          <Button variant="outline">Cadastrar-se</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
