import { DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { LoginForm } from "./login-form";

export function LoginDialogContent({
  handleOpenPasswordResetDialog
}: {
  handleOpenPasswordResetDialog: () => void;
}) {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Olá novamente!</DialogTitle>
        <DialogDescription>Acesse a sua conta:</DialogDescription>
      </DialogHeader>
      <LoginForm
        handleOpenPasswordResetDialog={handleOpenPasswordResetDialog}
      />
    </>
  );
}
