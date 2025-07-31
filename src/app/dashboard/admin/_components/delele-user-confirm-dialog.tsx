import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { useDeleteUserById } from "@/hooks/use-delete-user-by-id";
import { User } from "@/types";
import { ReactNode, useState } from "react";

interface DeleteUserConfirmDialogProps {
  user: User;
  children: ReactNode;
}

export function DeleteUserConfirmDialog({
  user,
  children
}: DeleteUserConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = useDeleteUserById();

  function handleDeleteUser() {
    mutate(user.id);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-[500px]">
        <DialogHeader className="pt-6">
          <DialogTitle>Tem certeza dessa ação?</DialogTitle>
          <DialogDescription>
            Esta ação irá apagar todos os dados do usuário: {user.name}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-wrap items-center gap-4 pt-12">
          <DialogClose asChild>
            <Button
              className="border-secondary hover:bg-secondary w-full font-semibold sm:w-auto"
              variant="outline"
              type="button"
              disabled={isPending}
            >
              Cancelar
            </Button>
          </DialogClose>

          <Button
            type="button"
            className="bg-destructive/70 hover:bg-destructive/80 flex w-full items-center gap-3 border-0 font-semibold sm:w-auto"
            onClick={handleDeleteUser}
            disabled={isPending}
          >
            {isPending ? <Spinner /> : "Deletar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
