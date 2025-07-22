import {
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { RegisterUserForm } from "./create-form";

export function RegisterUserContent() {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Cadastrando um novo anunciante</DialogTitle>
        <DialogDescription>
          Vamos cadastrar um novo anunciante
        </DialogDescription>
      </DialogHeader>
      <RegisterUserForm />
    </>
  );
}
