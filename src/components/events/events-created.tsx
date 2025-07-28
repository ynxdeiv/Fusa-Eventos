"use client";
import { useMediaQuery } from "react-responsive";
import {
  LocationPin,
  Calendar,
  Trash,
  Filter,
  Pencil,
  NotFoundLoupe
} from "../icons";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import { useEventData } from "@/hooks/use-get-event-info";

export default function CreatedEvent() {
  const { data, isSuccess } = useEventData();

  const isMobile = useMediaQuery({ maxWidth: 768 });

  if (isSuccess && data?.length === 0) {
    return (
      <div className="flex justify-center">
        <div className="bg-primary mt-[20px] overflow-y-auto rounded-xl p-6 md:h-[890px] md:w-[1367px]">
          <NotFoundLoupe />
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <div className="bg-primary mt-[20px] flex flex-col gap-[20px] overflow-y-auto rounded-xl p-6 md:h-[890px] md:w-[1367px]">
        <div>
          <Filter />
        </div>
        <div className="flex flex-col gap-8">
          {data?.map((event) => (
            <div
              key={event.id}
              className={`bg-admin flex flex-col items-center justify-center gap-4 rounded border-none p-4 ${isMobile ? "h-[295px] w-[306px]" : "h-[165px] flex-row items-center justify-center"}`}
            >
              <div
                className={`${isMobile ? "h-[130px] w-[306px]" : "border-primary h-[127px] w-[165px] flex-shrink-0 border-3 shadow-md"} relative overflow-hidden rounded-[8px]`}
              >
                <Image
                  src={event.image}
                  alt="Imagem do evento"
                  layout="fill"
                  objectFit="cover"
                  className="rounded-[8px]"
                />
              </div>

              {isMobile ? (
                <>
                  <div className="flex max-w-[250px] flex-col">
                    <p className="text-admin h-[20px] w-fit rounded-2xl bg-white p-0.5 text-center text-[12px] uppercase">
                      {event.category}
                    </p>
                    <h1 className="text-[20px] font-bold text-white uppercase">
                      {event.name}
                    </h1>
                    <p className="text-[12px] overflow-ellipsis text-white">
                      {event.description}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex w-[250px] flex-col justify-evenly bg-transparent text-justify">
                    <p className="text-admin h-[20px] w-fit rounded-2xl border-0 bg-white p-0.5 text-center text-[12px] uppercase">
                      {event.category}
                    </p>
                    <h1 className="text-[20px] font-bold text-white uppercase">
                      {event.name}
                    </h1>
                    <p className="text-[12px] overflow-ellipsis text-white">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex w-[180px] flex-shrink-0 flex-col justify-center gap-4 bg-transparent p-2 text-left">
                    <div className="flex items-center gap-2">
                      <Calendar />
                      <p className="text-[14px] leading-tight text-white">
                        {event.addressNumber}
                      </p>
                    </div>

                    <div className="flex items-start gap-2">
                      <LocationPin />
                      <div className="flex flex-col">
                        <p className="text-[14px] leading-tight text-white">
                          {new Date(event.date).toLocaleDateString("pt-BR")}
                        </p>
                        <p className="text-[14px] leading-tight text-white">
                          {new Date(event.date).toLocaleTimeString("pt-BR", {
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex h-full w-fit flex-col justify-center rounded bg-transparent px-2 py-1">
                    <div>
                      <Progress value={33} />
                    </div>
                    <div>
                      <p className="text-[14px] text-white">
                        <span className="font-bold text-white">65%</span>{" "}
                        Ingressos vendidos
                      </p>
                    </div>
                  </div>

                  <div className="flex h-full w-fit flex-col justify-center rounded bg-transparent px-2 py-1">
                    <div>
                      <span className="font-bold text-white">
                        {event.ticketNumber}
                      </span>
                    </div>
                    <div>
                      <p className="text-[14px] text-white">
                        Ingressos Restantes
                      </p>
                    </div>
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
                    <button>
                      <Trash />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
