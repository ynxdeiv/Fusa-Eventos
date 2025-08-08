"use client";
import { useMediaQuery } from "react-responsive";
import { LocationPin, Calendar, Trash, Pencil } from "../icons";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import { useEventData } from "@/hooks/use-get-event-info";
import EventsEmpty from "@/components/events/events-not-found";
import { useDeleteEvent } from "@/hooks/use-delete-event";
import { InfoEventDialog } from "@/app/dashboard/events/_components/info-event-dialog";
import { useAddressesFromCeps } from "@/hooks/use-address";
import { DeleteEventConfirmDialog } from "./delete-event-confirm-dialog";

export default function CreatedEvent() {
  const { data } = useEventData();
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const deleteEvent = useDeleteEvent();

  const ceps = data?.map((event) => event.cep) || [];
  const { data: addresses } = useAddressesFromCeps(ceps);

  if (!data || data.length === 0) {
    return (
      <div className="flex justify-center">
        <EventsEmpty />
      </div>
    );
  }

  return (
    <div className="flex h-full justify-center px-2 pb-10 sm:px-5 md:px-0">
      <div className="bg-primary mt-[20px] flex w-full max-w-full flex-col gap-[20px] overflow-y-auto rounded-xl p-6 md:w-auto md:max-w-[1367px]">
        <div className="flex flex-col gap-8">
          {data?.map((event, index) => {
            const handleDeleteEvent = () => {
              deleteEvent.mutate(event.id);
            };

            const address = addresses?.[index];

            const totalTickets = event.ticketTypes.reduce(
              (acc, ticket) => acc + ticket.quantity,
              0
            );
            const ticketsSold = event.ticketTypes.reduce(
              (acc, ticket) => acc + ticket.sold,
              0
            );
            const ticketsRemaining = totalTickets - ticketsSold;
            const progressValue =
              totalTickets > 0 ? (ticketsSold / totalTickets) * 100 : 0;

            return (
              <div
                key={event.id}
                className={`bg-admin flex flex-col items-center justify-between gap-4 rounded border-none p-4 ${
                  isMobile
                    ? "h-auto"
                    : "h-[165px] flex-row items-center justify-between"
                }`}
              >
                <div
                  className={
                    "relative h-[127px] w-full overflow-hidden rounded-[8px] md:w-[165px]"
                  }
                >
                  <Image
                    src={event.image}
                    alt="Imagem do evento"
                    className="h-full w-full rounded-[8px] object-cover"
                    width={165}
                    height={127}
                  />
                </div>

                <div className="md:justify-stat flex w-full max-w-full items-center justify-between gap-3 md:w-auto md:max-w-[200px] md:items-start">
                  <div className="flex flex-col gap-2">
                    <p className="text-admin max-w-[76px] rounded-2xl border-0 bg-white p-0.5 text-center text-[12px] uppercase">
                      {event.category}
                    </p>
                    <h1 className="text-base font-bold text-white uppercase sm:text-xl md:text-base">
                      {event.name}
                    </h1>
                  </div>

                  <div className="flex gap-[15px] md:hidden">
                    <InfoEventDialog event={event}>
                      <button>
                        <Pencil className="size-8" />
                      </button>
                    </InfoEventDialog>

                    <DeleteEventConfirmDialog
                      handleOnDelete={handleDeleteEvent}
                      description={`Tem certeza que deseja deletar o evento: ${event.name}?`}
                    >
                      <button type="button">
                        <Trash className="size-8" />
                      </button>
                    </DeleteEventConfirmDialog>
                  </div>
                </div>

                <p className="block self-start text-sm text-white sm:text-base md:hidden">
                  {event.description}
                </p>

                <div className="hidden max-w-[166px] flex-col items-start justify-between gap-2 bg-transparent md:flex">
                  <div className="flex items-center gap-2">
                    <Calendar />
                    <div className="flex flex-col leading-tight">
                      <p className="truncate text-[12px] text-white">
                        {new Date(event.date).toLocaleDateString("pt-BR", {
                          day: "numeric",
                          month: "short",
                          year: "numeric"
                        })}
                      </p>
                      <p className="truncate text-[12px] text-white">
                        {new Date(event.date).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <LocationPin />
                    <p className="text-[14px] leading-tight text-white">
                      {address?.logradouro}
                    </p>
                  </div>
                </div>

                <div className="hidden h-full w-fit flex-col justify-center rounded bg-transparent px-2 py-1 md:flex">
                  <Progress value={progressValue} />
                  <p className="text-[14px] text-white">
                    <span className="font-bold text-white">
                      {Math.round(progressValue)}%
                    </span>{" "}
                    Ingressos vendidos
                  </p>
                </div>

                <div className="hidden h-full w-fit flex-col justify-center rounded bg-transparent px-2 py-1 md:flex">
                  <span className="font-bold text-white">
                    {ticketsRemaining}
                  </span>
                  <p className="text-[14px] text-white">Ingressos Restantes</p>
                </div>
                <div className="hidden h-full w-fit flex-col justify-center rounded bg-transparent px-2 py-1 md:flex">
                  <span className="font-bold text-white">
                    R$ {event.revenue}
                  </span>
                  <p className="text-[14px] text-white">Lucro total</p>
                </div>
                <div className="hidden flex-col gap-[15px] md:flex">
                  <InfoEventDialog event={event}>
                    <button>
                      <Pencil />
                    </button>
                  </InfoEventDialog>

                  <DeleteEventConfirmDialog
                    handleOnDelete={handleDeleteEvent}
                    description={`Tem certeza que deseja deletar o evento: ${event.name}?`}
                  >
                    <button type="button">
                      <Trash />
                    </button>
                  </DeleteEventConfirmDialog>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
