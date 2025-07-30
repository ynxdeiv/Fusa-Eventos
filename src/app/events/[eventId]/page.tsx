"use client";

import { EventSearchBar } from "@/components/event-search-bar";
import { EventCard } from "@/components/events/event-card";
import { Footer } from "@/components/footer";
import {
  ArrowCircleLeft,
  CalendarBlank,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
  MapPin,
  Ticket
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useGetEventById } from "@/hooks/use-get-event-by-id";
import { useGetEvents } from "@/hooks/use-get-events";
import { getCepData } from "@/lib/routes";
import { cn, formatCep, formatEventDate } from "@/lib/utils";
import { AddressFromCep } from "@/types";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { DescriptionDetailsPopup } from "./_components/description-details-popup";

const MAX_EVENTS = 7;

export default function EventDetailsPage() {
  const { eventId } = useParams();
  const { back } = useRouter();

  const [eventLocal, setEventLocal] = useState<AddressFromCep>();

  const { data: eventData, isSuccess: isEventDataSuccess } = useGetEventById({
    id: String(eventId)
  });

  const { data: events } = useGetEvents({
    params: {
      limit: MAX_EVENTS,
      page: 1
    }
  });

  async function handleGetCepData(rawCep: string) {
    const response = await getCepData(rawCep);
    const local = response?.data;

    setEventLocal(local);
  }

  useEffect(() => {
    if (eventData?.data?.[0].cep) {
      handleGetCepData(event.cep);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEventDataSuccess]);

  if (!eventData) return;

  const event = eventData.data?.[0];
  const moreEvents = events?.data
    .slice(0, 7)
    .filter((item) => item.id !== event.id);

  return (
    <main className="min-h-dvh w-full pt-8">
      <div className="mx-auto w-full max-w-[1208px] pb-9">
        <EventSearchBar />
      </div>

      <div
        className="relative h-[503px] w-full rounded-[20px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${event.image})` }}
      >
        <button
          onClick={() => back()}
          type="button"
          className="absolute top-9 left-9 z-30 text-white"
        >
          <ArrowCircleLeft className="size-16" />
        </button>
      </div>

      <div className="relative z-10 -mt-24 flex w-full items-stretch justify-center">
        <div className="rounded-custom bg-light-gray shadow-ticket flex h-full w-[520px] flex-col gap-5 p-[30px]">
          <h3 className="text-2xl font-bold text-black uppercase">
            {event.name}
          </h3>
          <Separator className="bg-black" />
          <div className="flex flex-col text-base font-normal text-black">
            <span>
              {eventLocal?.logradouro}, {event.addressNumber} -{" "}
              {eventLocal?.bairro}
            </span>
            <span>
              {eventLocal?.localidade} - {eventLocal?.uf},{" "}
              {formatCep(event.cep)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-gradient-blue rounded-custom self-start p-[10px] text-xs font-semibold text-white">
              {event.category}
            </div>

            {event.attractions.map((attraction) => {
              return (
                <div
                  key={attraction.name}
                  className="bg-gradient-blue rounded-custom self-start p-[10px] text-xs font-semibold text-white"
                >
                  {attraction.name}
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-black">
              <MapPin /> {eventLocal?.estado} - {eventLocal?.uf}
            </div>
            <div className="flex items-center gap-1 text-black">
              <CalendarBlank className="size-4" /> {formatEventDate(event.date)}
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 size-[50px] -translate-1/2 rounded-full bg-black" />
          <div className="absolute top-1/2 h-[90%] -translate-1/2 border-[2px] border-dashed border-black" />
        </div>

        <div className="rounded-custom bg-light-gray shadow-ticket flex w-[272px] flex-col items-center justify-center gap-4 p-[30px]">
          <span className="flex items-center gap-1">
            <Ticket /> Ingressos{" "}
            {event.active ? "Disponíveis" : "Indisponíveis"}
          </span>

          <Button
            disabled={!event.active}
            className={cn("", {
              ["bg-[#555555] hover:bg-[#494949]"]: !event.active
            })}
          >
            Comprar Ingressos
          </Button>

          <div className="flex w-full max-w-[180px] items-center gap-1">
            <div className="flex-1 border border-black" />
            <div className="size-[10px] rounded-full bg-black" />
            <div className="flex-1 border border-black" />
          </div>

          <ul className="flex items-center gap-3">
            <li>
              <InstagramLogo className="size-6" />
            </li>
            <li>
              <FacebookLogo className="size-6" />
            </li>
            <li>
              <LinkedinLogo className="size-6" />
            </li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-[480px_272px] place-content-center gap-10 pt-14">
        <div className="flex flex-col">
          <span className="pb-10 text-[2rem] text-white">
            Detalhes do evento
          </span>
          <p className="line-clamp-[8] max-h-[195px] text-justify text-white">
            {event.description}
          </p>
          <DescriptionDetailsPopup description={event.description}>
            <Button className="rounded-custom mt-6 h-auto self-start px-[10px] py-2 font-semibold">
              Saiba mais
            </Button>
          </DescriptionDetailsPopup>
        </div>

        <div className="flex flex-col">
          <span className="pb-10 text-[2rem] text-white">Organizador</span>
          <div className="rounded-custom flex flex-col gap-6 bg-white/80 p-5">
            <div className="flex items-center gap-[10px]">
              <div
                className="min-h-16 min-w-16 rounded-full bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${event.User.image})`
                }}
              />
              <span className="text-xl font-semibold text-black">
                {event.User.name}
              </span>
            </div>

            <div className="flex flex-col">
              <span className="text-xs text-black">Email</span>
              <Link
                href={`mailto:${event.User.email}`}
                className="text-blue-2 text-base"
              >
                {event.User.email}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col justify-center gap-10 pt-16">
        <div className="mx-auto flex w-full max-w-[1208px] flex-col gap-10 pb-9">
          <div className="flex items-center justify-between">
            <span className="text-4xl font-bold text-white">
              Você também pode gostar
            </span>

            <Link href="/events">
              <Button className="bg-blue rounded-custom h-8 border-0 p-[10px] hover:bg-[#006AD4]">
                Ver mais
              </Button>
            </Link>
          </div>

          {moreEvents && moreEvents?.length > 0 ? (
            <section className="grid grid-cols-3 gap-x-10 gap-y-[50px]">
              {moreEvents.map((event) => {
                return (
                  <Link href={`/events/${event.id}`} key={event.id}>
                    <EventCard event={event} />
                  </Link>
                );
              })}
            </section>
          ) : (
            <div className="mx-auto text-lg text-white">
              Não há outros eventos relacionados
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1208px] pb-9">
        <Footer />
      </div>
    </main>
  );
}
