import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

import { CreateEventForm } from "./creat-event-form";
import { useState } from "react";

interface CreateEventDialogProps {
  children: React.ReactNode;
}

export function CreateEventDialog({ children }: CreateEventDialogProps) {
  const [open, setOpen] = useState(false);

  function handleCloseDialog() {
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="xs:top-20 xs:max-h-[80dvh] xs:max-w-[872px] xs:-translate-y-0 xs:rounded-[20px] max-h-dvh gap-[30px] overflow-y-auto rounded-[0px] border-transparent">
        <DialogHeader className="pt-0">
          <DialogTitle className="xs:text-[2rem] text-[1.75rem] sm:text-[2.5rem]">
            Crie um novo evento
          </DialogTitle>
        </DialogHeader>
        <Separator />
        <CreateEventForm handleCloseDialog={handleCloseDialog} />
      </DialogContent>
    </Dialog>
  );
}
