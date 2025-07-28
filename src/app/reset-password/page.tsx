"use client";

import { NewPasswordDialogContent } from "@/components/login/password-reset/new-password-dialog-content";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function ResetPasswordPage() {
  const { push } = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      toast("Você não possui um token para fazer isso!", {
        type: "error",
        autoClose: 1500,
        theme: "dark"
      });

      push("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!token) return null;

  return (
    <div className="flex h-screen items-center justify-center">
      <Dialog open={true}>
        <DialogContent showCloseButton={false} className="border-transparent">
          <NewPasswordDialogContent token={token} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
