import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import Image from "next/image";
import { useEventData } from "@/hooks/use-get-event-info";
import { CalendarCheck, Clock, MapPin } from "@/components/icons";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "react-responsive";
import { Event } from "@/types/event";
import { useAddressesFromCeps } from "@/hooks/use-address";
import { EditEventDialog } from "./edit-event-dialog";

interface InfoEventDialogProps {
  event: Event;
  children: React.ReactNode;
}

export function InfoEventDialog({ event, children }: InfoEventDialogProps) {
  const { data } = useEventData();
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  const ceps = data?.map((event) => event.cep) || [];
  const { data: addressesRaw } = useAddressesFromCeps(ceps);

  function normalizeCep(cep: string) {
    return cep?.replace(/\D/g, "") || "";
  }

  const addresses = addressesRaw?.filter(Boolean) || [];

  const address = addresses.find(
    (addr) => normalizeCep(addr?.cep) === normalizeCep(event.cep)
  );

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className={`fixed gap-[30px] overflow-y-auto border-transparent ${
          isMobile
            ? "h-screen w-screen rounded-none p-4"
            : "top-1/2 left-1/2 max-h-[90vh] max-w-[872px] -translate-x-1/2 -translate-y-1/2 rounded-[20px] p-6"
        }`}
      >
        <DialogHeader>
          <DialogTitle
            className={`font-bold text-white ${
              isMobile ? "text-2xl" : "text-[40px]"
            }`}
          >
            Eventos
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center">
          <div
            className={`overflow-hidden ${
              isMobile ? "h-[200px] w-full" : "h-[500px] w-[700px]"
            }`}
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
            className={`w-full text-center font-bold break-words text-white ${
              isMobile ? "px-4 text-xl" : "text-[40px]"
            }`}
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
            <p>{address?.logradouro}</p>
          </div>
        </div>

        {event.description && (
          <div className="px-4 text-justify text-white">
            <p>{event.description}</p>
          </div>
        )}

        <Separator className="my-4" />

        <div className="flex flex-row flex-wrap justify-between gap-4 px-4 text-white md:flex-row md:justify-around">
          <div className="text-justify text-white">
            <p>
              CEP:
              <br />
            </p>
            {event.cep}
          </div>
          <div className="text-justify text-white">
            <p>
              Cidade
              <br />
            </p>
            {address?.localidade}
          </div>
          <div className="text-justify text-white">
            <p>
              Bairro:
              <br />
            </p>
            {address?.bairro}
          </div>
          <div className="text-justify text-white">
            <p>
              Rua
              <br />
            </p>
            {address?.logradouro}
          </div>
          <div className="text-justify text-white">
            <p>
              Complemento
              <br />
            </p>
            {address?.complemento}
          </div>
        </div>

        <Separator className="my-4" />

        <div className="mx-auto flex w-full max-w-[800px] flex-col flex-wrap gap-[32px] px-2 text-white md:flex-row">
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

        <div className="flex flex-col gap-4 text-white">
          <h2 className="max-w-[800px] text-[32px] font-bold text-white">
            Ingressos:
          </h2>
          <div className="flex flex-col gap-4">
            {event.ticketTypes.map((ticket) => (
              <div
                key={ticket.id}
                className="flex flex-row items-center justify-around gap-2 p-4"
              >
                <div className="min-w-[80px] flex-1 text-center text-sm">
                  <p className="font-bold">Tipo</p>
                  <span className="capitalize">{ticket.name}</span>
                </div>
                <div className="min-w-[80px] flex-1 text-center text-sm">
                  <p className="font-bold">Quantidade</p>
                  <span>{ticket.quantity}</span>
                </div>
                <div className="min-w-[80px] flex-1 text-center text-sm">
                  <p className="font-bold">Valor</p>
                  <span>R$ {ticket.price}</span>
                </div>
                <div className="min-w-[80px] flex-1 text-center text-sm">
                  <p className="font-bold">Vendidos</p>
                  <span>{ticket.sold}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <DialogFooter className="px-4">
          <EditEventDialog defaultValue={event} address={address}>
            <Button variant="outline" className="w-full md:w-auto">
              Editar
            </Button>
          </EditEventDialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
