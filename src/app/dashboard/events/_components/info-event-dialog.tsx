import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import Image from "next/image";
import { CalendarCheck, Clock, MapPin } from "@/components/icons";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "react-responsive";
import { Event } from "@/types/event";

interface EditEventDialogProps {
  event: Event;
  children: React.ReactNode;
}

export function EditEventDialog({ event, children }: EditEventDialogProps) {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className={` ${
          isMobile
            ? "h-screen w-screen rounded-none p-4"
            : "top-1/2 left-1/2 max-h-[90vh] max-w-[872px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] p-6"
        } fixed gap-[30px] overflow-y-auto border-transparent`}
      >
        <DialogHeader>
          <DialogTitle
            className={`${isMobile ? "text-2xl" : "text-[40px]"} font-bold text-white`}
          >
            Eventos
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center">
          <div
            className={`${isMobile ? "h-[200px] w-full" : "h-[500px] w-[700px]"} overflow-hidden`}
          >
            <Image
              src={event.image}
              alt={event.name}
              width={isMobile ? 400 : 700}
              height={isMobile ? 200 : 500}
              className="h-full w-full object-cover"
            />
          </div>

          <h1
            className={`${isMobile ? "px-4 text-xl" : "text-[40px]"} w-full text-center font-bold break-words text-white`}
          >
            {event.name}
          </h1>
        </div>

        <div className="flex flex-row flex-wrap justify-evenly gap-4 px-4 text-sm text-white">
          <div className="flex items-center gap-2">
            <CalendarCheck />
            <p>{new Date(event.date).toLocaleDateString("pt-BR")}</p>
          </div>
          <div className="flex items-center gap-2">
            <Clock />
            <p>
              {new Date(event.date).toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit"
              })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <MapPin />
            <p>Local do evento</p>
          </div>
        </div>

        <div className="px-4 text-justify text-white">
          {event.description && <p>{event.description}</p>}
        </div>

        <Separator className="my-4" />

        <div className="px-4 text-justify text-white">
          <p>CEP: {event.cep}</p>
        </div>

        <Separator className="my-4" />

        <div
          className={
            "mx-auto flex w-full max-w-[800px] flex-row flex-wrap gap-[32px] px-2 text-white"
          }
        >
          <div className="flex flex-1 flex-col justify-center truncate">
            <span className="font-semibold">Categoria</span>
            <p className="truncate">{event.category}</p>
          </div>
          <div className="flex flex-1 flex-col justify-center truncate">
            <span className="font-semibold">Atrações</span>
            <p className="truncate">
              {event.attractions
                .map((attraction) => attraction.name)
                .join(", ")}
            </p>
          </div>
        </div>

        <h2 className="max-w-[800px] text-[32px] font-bold text-white">
          Ingressos:
        </h2>

        <div className="mx-auto flex w-full max-w-[800px] flex-row gap-6 px-2 text-white">
          <div className="w-fit text-left">
            <p className="font-bold">Tipo</p>
            <span className="capitalize">{event.ticketType}</span>
          </div>
          <div className="w-fit text-left">
            <p className="font-bold">Quantidade</p>
            <span>{event.ticketNumber} Ingressos</span>
          </div>
          <div className="w-fit text-left">
            <p className="font-bold">Valor</p>
            <span>R$ {event.ticketPrice}</span>
          </div>
        </div>
        <DialogFooter className="px-4">
          <Button variant="outline" className="w-full md:w-auto">
            Editar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
