import { ReactNode, useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog";

import { LoginDialogContent } from "./login-dialog-content";
import { ForgotPasswordDialogContent } from "./password-reset/password-reset-dialog-content";
import { SentResetPasswordDialogContent } from "./password-reset/sent-password-reset-dialog-content";

interface LoginDialogProps {
  children: ReactNode;
}

export function LoginDialog({ children }: LoginDialogProps) {
  const [currentlyOpen, setCurrentlyOpen] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  function handleDialogIsOpen(open: boolean) {
    setIsOpen(open);

    // Quando o dialogo for fechado, reseta o estado de currentlyOpen, para voltar ao conteudo inicial
    // Isso é necessário para que o dialogo possa ser reaberto com o conteudo inicial
    // sem precisar recarregar a pagina.
    // O setTimeout é por causa da animação para fechar o dialog.
    if (!open) {
      setTimeout(() => {
        setCurrentlyOpen(0);
      }, 200);
    }
  }

  function handleOpenPasswordResetDialog() {
    // Muda o conteudo do dialog para o de resetar senha
    setCurrentlyOpen(1);
  }

  function handleReturnToLoginDialog() {
    // Muda o conteudo do dialog para o de login
    setCurrentlyOpen(0);
  }

  function handleSentPasswordResetDialog() {
    // Muda o conteudo do dialog para o de redefinir senha enviado
    setCurrentlyOpen(2);
  }

  // Função que retorna o conteudo atual do dialog, baseado no estado currentlyOpen
  // Isso permite que o dialog tenha diferentes conteudos, como login, registro, etc.
  // Você pode adicionar mais casos no switch para outros conteudos.
  function getCurrentContent() {
    switch (currentlyOpen) {
      case 1:
        // Retorna o dialog de resetar senha
        return (
          <ForgotPasswordDialogContent
            handleReturnToLoginDialog={handleReturnToLoginDialog}
            handleSentPasswordResetDialog={handleSentPasswordResetDialog}
          />
        );
      case 2:
        // Retorna o dialog de redefinir senha enviado
        return <SentResetPasswordDialogContent />;

      // Por padrão, retorna o conteudo de login
      default:
        return (
          <LoginDialogContent
            handleOpenPasswordResetDialog={handleOpenPasswordResetDialog}
          />
        );
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>{getCurrentContent()}</DialogContent>
    </Dialog>
  );
}
