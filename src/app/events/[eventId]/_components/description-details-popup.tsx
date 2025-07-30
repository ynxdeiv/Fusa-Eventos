import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { ReactNode } from "react";

interface DescriptionDetailsPopupProps {
  description: string;
  children: ReactNode;
}

export function DescriptionDetailsPopup({
  description,
  children
}: DescriptionDetailsPopupProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-1/2">
        <DialogTitle className="text-2xl">Descrição do evento</DialogTitle>
        <DialogDescription className="pb-10 text-justify text-base">
          {description}
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
