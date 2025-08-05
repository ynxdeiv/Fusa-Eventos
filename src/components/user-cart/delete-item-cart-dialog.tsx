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
import { ReactNode, useState } from "react";

interface DeleteUserConfirmDialogProps {
  children: ReactNode;
  description: string;
  handleOnDelete: () => void;
}

export function DeleteCartItemDialog({
  description,
  children,
  handleOnDelete
}: DeleteUserConfirmDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-[500px]">
        <DialogHeader className="pt-6">
          <DialogTitle>Tem certeza dessa ação?</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-wrap items-center gap-4 pt-12">
          <DialogClose asChild>
            <Button
              className="border-secondary hover:bg-secondary w-full font-semibold sm:w-auto"
              variant="outline"
              type="button"
            >
              Cancelar
            </Button>
          </DialogClose>

          <Button
            type="button"
            className="bg-destructive/70 hover:bg-destructive/80 flex w-full items-center gap-3 border-0 font-semibold sm:w-auto"
            onClick={handleOnDelete}
          >
            Deletar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
