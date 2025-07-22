"use client";

import { NewPasswordDialogContent } from "@/components/login/password-reset/new-password-dialog-content";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useParams } from "next/navigation";

export default function NewPasswordPage() {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { token } = useParams();

  return (
    <div className="flex h-screen items-center justify-center">
      <Dialog open={true}>
        <DialogContent showCloseButton={false} className="border-transparent">
          <NewPasswordDialogContent />
        </DialogContent>
      </Dialog>
    </div>
  );
}
