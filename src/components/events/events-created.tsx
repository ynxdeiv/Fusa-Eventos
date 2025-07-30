"use client";
import { useMediaQuery } from "react-responsive";
import { LocationPin, Calendar, Trash, Pencil } from "../icons";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import { useEventData } from "@/hooks/use-get-event-info";
import EventsEmpty from "@/components/events/events-not-found";
import { useDeleteEvent } from "@/hooks/use-delete-event";

export default function CreatedEvent() {
  const { data } = useEventData();
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const deleteEvent = useDeleteEvent();

  if (!data || data.length === 0) {
    return (
      <div className="flex justify-center">
        <EventsEmpty />
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <div className="bg-primary mt-[20px] flex h-[685px] flex-col gap-[20px] overflow-y-auto rounded-xl p-6 md:h-[890px] md:w-[1367px]">
        <div className="flex flex-col gap-8">
          {data?.map((event) => {
            const handleDelete = () => {
              if (confirm("Tem certeza que deseja deletar este evento?")) {
                deleteEvent.mutate(event.id);
              }
            };

            return (
              <div
                key={event.id}
                className={`bg-admin flex flex-col items-center justify-center gap-4 rounded border-none p-4 ${isMobile ? "h-[295px] w-[306px]" : "h-[165px] flex-row items-center justify-center"}`}
              >
                <div
                  className={`relative overflow-hidden rounded-[8px] ${
                    isMobile
                      ? "h-[130px] w-[306px]"
                      : "border-primary h-[127px] w-[165px] flex-shrink-0 border-3 shadow-md"
                  }`}
                >
                  <Image
                    src={event.image}
                    alt="Imagem do evento"
                    layout="fill"
                    objectFit="cover"
                    className="rounded-[8px]"
                    objectPosition="top center"
                  />
                </div>

                {isMobile ? (
                  <div className="flex w-full flex-col px-[19px]">
                    <div className="flex w-full flex-row items-center justify-between">
                      <p className="text-admin m-1 flex h-[20px] w-[93px] flex-shrink-0 items-center justify-center rounded-2xl bg-white text-[12px] uppercase">
                        {event.category}
                      </p>
                      <div className="flex flex-row gap-[12px]">
                        <Pencil
                          width={28}
                          height={28}
                          className="cursor-pointer text-white hover:text-gray-200"
                        />
                        <button onClick={handleDelete}>
                          <Trash
                            width={28}
                            height={28}
                            className="cursor-pointer text-white hover:text-gray-200"
                          />
                        </button>
                      </div>
                    </div>

                    <h1 className="text-[20px] font-bold text-white uppercase">
                      {event.name}
                    </h1>
                    <p className="text-[12px] overflow-ellipsis text-white">
                      {event.description}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex w-[200px] flex-col items-start gap-3 bg-transparent">
                      <p className="text-admin h-[20px] w-[76px] rounded-2xl border-0 bg-white p-0.5 text-center text-[12px] uppercase">
                        {event.category}
                      </p>
                      <h1 className="text-[20px] font-bold text-white uppercase">
                        {event.name}
                      </h1>
                      <p className="text-justify text-[12px] text-white">
                        {event.description}
                      </p>
                    </div>

                    <div className="flex h-[65px] w-[166px] flex-col items-start justify-between bg-transparent">
                      <div className="flex items-center gap-2">
                        <Calendar />
                        <p className="truncate text-[14px] leading-tight text-white">
                          {event.cep}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <LocationPin />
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
                    </div>

                    <div className="flex h-full w-fit flex-col justify-center rounded bg-transparent px-2 py-1">
                      <Progress value={33} />
                      <p className="text-[14px] text-white">
                        <span className="font-bold text-white">65%</span>{" "}
                        Ingressos vendidos
                      </p>
                    </div>

                    <div className="flex h-full w-fit flex-col justify-center rounded bg-transparent px-2 py-1">
                      <span className="font-bold text-white">
                        {event.ticketNumber}
                      </span>
                      <p className="text-[14px] text-white">
                        Ingressos Restantes
                      </p>
                    </div>

                    <div className="flex h-full w-fit flex-col items-center justify-center rounded bg-transparent px-2 py-1">
                      <p className="text-[14px] font-bold text-white">
                        R$ {event.ticketPrice}
                      </p>
                    </div>

                    <div className="flex flex-col gap-[15px]">
                      <button>
                        <Pencil />
                      </button>
                      <button onClick={handleDelete}>
                        <Trash />
                      </button>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
