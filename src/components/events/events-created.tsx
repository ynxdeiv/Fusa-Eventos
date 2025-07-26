"use client";
import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { LocationPin, Calendar, Trash, Filter, Pencil } from "../icons";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";

interface Event {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  address: string;
  date: string;
  time: string;
  price: number;
  totalTickets: number;
  soldTickets: number;
  category: string;
}

export default function CreatedEvent() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setEvents([
        {
          id: "1",
          title: "NOME DO EVENTO",
          description:
            "non leo. dignissim, ipsum quis faucibus nec laoreet non, ipsum leo. faucibus Praesent In Sed vitae Praesent Ut nec elit in",
          imageUrl:
            "https://i.pinimg.com/originals/ae/b8/f6/aeb8f66cb6204442eea390d663694daf.jpg",
          address: "Rua tal de tal de tal",
          date: "20, Maio, 2025 ",
          time: "11:00 da Manhã",
          price: 60,
          totalTickets: 150,
          soldTickets: 90,
          category: "Música"
        },
        {
          id: "2",
          title: "NOME DO EVENTO",
          description:
            "non leo. dignissim, ipsum quis faucibus nec laoreet non, ipsum leo. faucibus Praesent In Sed vitae Praesent Ut nec elit in",
          imageUrl:
            "https://i.pinimg.com/originals/ae/b8/f6/aeb8f66cb6204442eea390d663694daf.jpg",
          address: "Rua tal de tal de tal",
          date: "20, Maio, 2025 ",
          time: "11:00 da Manhã",
          price: 60,
          totalTickets: 150,
          soldTickets: 90,
          category: "Música"
        },
        {
          id: "3",
          title: "NOME DO EVENTO",
          description:
            "non leo. dignissim, ipsum quis faucibus nec laoreet non, ipsum leo. faucibus Praesent In Sed vitae Praesent Ut nec elit in",
          imageUrl:
            "https://i.pinimg.com/originals/ae/b8/f6/aeb8f66cb6204442eea390d663694daf.jpg",
          address: "Rua tal de tal de tal",
          date: "20, Maio, 2025 ",
          time: "11:00 da Manhã",
          price: 60,
          totalTickets: 150,
          soldTickets: 90,
          category: "Música"
        },
        {
          id: "4",
          title: "NOME DO EVENTO",
          description:
            "non leo. dignissim, ipsum quis faucibus nec laoreet non, ipsum leo. faucibus Praesent In Sed vitae Praesent Ut nec elit in",
          imageUrl:
            "https://i.pinimg.com/originals/ae/b8/f6/aeb8f66cb6204442eea390d663694daf.jpg",
          address: "Rua tal de tal de tal",
          date: "20, Maio, 2025 ",
          time: "11:00 da Manhã",
          price: 60,
          totalTickets: 150,
          soldTickets: 90,
          category: "Música"
        },
        {
          id: "5",
          title: "NOME DO EVENTO",
          description:
            "non leo. dignissim, ipsum quis faucibus nec laoreet non, ipsum leo. faucibus Praesent In Sed vitae Praesent Ut nec elit in",
          imageUrl:
            "https://i.pinimg.com/originals/ae/b8/f6/aeb8f66cb6204442eea390d663694daf.jpg",
          address: "Rua tal de tal de tal",
          date: "20, Maio, 2025 ",
          time: "11:00 da Manhã",
          price: 60,
          totalTickets: 150,
          soldTickets: 90,
          category: "Música"
        }
      ]);
    });
  }, []);
  const isMobile = useMediaQuery({ maxWidth: 768 });

  return (
    <div className="flex justify-center">
      <div className="bg-primary mt-[20px] overflow-y-auto rounded-xl p-6 md:h-[890px] md:w-[1367px]">
        <div>
          <Filter />
        </div>
        <div className="flex flex-col gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className={`bg-admin flex flex-col items-center gap-4 rounded border-none p-4 ${isMobile ? "h-[295px] w-[306px]" : "h-[165px] flex-row"}`}
            >
              {/* Imagem adaptável */}
              <div
                className={`${isMobile ? "h-[130px] w-[306px]" : "border-primary h-[127px] w-[165px] flex-shrink-0 border-3 shadow-md"} relative overflow-hidden rounded-[8px]`}
              >
                <Image
                  src={event.imageUrl}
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
                      tag do evento
                    </p>
                    <h1 className="text-[20px] font-bold text-white uppercase">
                      {event.title}
                    </h1>
                    <p className="text-[12px] overflow-ellipsis text-white">
                      {event.description}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex max-w-[250px] flex-col justify-evenly bg-transparent text-justify">
                    <p className="text-admin h-[20px] w-fit rounded-2xl border-0 bg-white p-0.5 text-center text-[12px] uppercase">
                      tag do evento
                    </p>
                    <h1 className="text-[20px] font-bold text-white uppercase">
                      {event.title}
                    </h1>
                    <p className="text-[12px] overflow-ellipsis text-white">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex w-[180px] flex-shrink-0 flex-col justify-center gap-4 bg-transparent p-2 text-left">
                    <div className="flex items-center gap-2">
                      <Calendar />
                      <p className="text-[14px] leading-tight text-white">
                        {event.address}
                      </p>
                    </div>

                    <div className="flex items-start gap-2">
                      <LocationPin />
                      <div className="flex flex-col">
                        <p className="text-[14px] leading-tight text-white">
                          {event.date}
                        </p>
                        <p className="text-[14px] leading-tight text-white">
                          {event.time}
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
                        {event.totalTickets - event.soldTickets}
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
                      ${event.price}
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
