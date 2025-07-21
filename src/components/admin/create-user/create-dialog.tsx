"use client";
import { ReactNode, useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { RegisterUserContent } from "./create-dialog-content";

interface RegisterUserProps {
  children: ReactNode;
}

export function RegisterUserDialog({ children }: RegisterUserProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleRegisterIsOpen(open: boolean) {
    setIsOpen(open);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleRegisterIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <RegisterUserContent />
      </DialogContent>
    </Dialog>
  );
}
