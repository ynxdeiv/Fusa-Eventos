"use client";

import { EventSearchBar } from "@/components/event-search-bar";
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
import { EventsSection } from "@/components/events/events-section";
import { Spinner } from "@/components/ui/spinner";
import { isBefore } from "date-fns";

const MAX_EVENTS = 7;

export default function EventDetailsPage() {
  const { eventId } = useParams();
  const { back, push } = useRouter();
  const [eventLocal, setEventLocal] = useState<AddressFromCep>();

  const {
    data: eventData,
    isSuccess: isEventDataSuccess,
    isLoading: isEventDataLoading
  } = useGetEventById({
    id: String(eventId)
  });

  const {
    data: events,
    isLoading: isMoreEventsLoading,
    isError: isMoreEventsError
  } = useGetEvents({
    params: {
      limit: MAX_EVENTS,
      page: 1,
      timeframe: "upcoming"
    }
  });

  async function handleGetCepData(rawCep: string) {
    const local = await getCepData(rawCep);

    setEventLocal(local);
  }

  function handleBuyTicket() {
    push(`/events/${event.id}/checkout`);
  }

  useEffect(() => {
    if (eventData?.data?.[0].cep) {
      handleGetCepData(event.cep);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEventDataSuccess]);

  if (isEventDataLoading)
    return (
      <div className="flex h-72 items-center justify-center text-white">
        <Spinner />
      </div>
    );

  if (!eventData)
    return (
      <div className="flex h-72 items-center justify-center text-white">
        Não foi encontrado um evento com o id informado.
      </div>
    );

  const event = eventData.data?.[0];
  const moreEvents = events?.data
    .slice(0, 7)
    .filter((item) => item.id !== event.id);
  const isEventActive = event.active && isBefore(new Date(), event.date);
  const isTicketsSold = event.ticketTypes.every(
    (ticket) => ticket.quantity === ticket.sold
  );

  return (
    <main className="h-full w-full pt-8">
      <div className="mx-auto w-full max-w-[1208px] px-5 pb-9">
        <EventSearchBar />
      </div>

      <div
        className="relative h-[503px] w-full rounded-[20px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${event.image})` }}
      >
        <button
          onClick={() => back()}
          type="button"
          className="absolute top-9 left-5 z-30 text-white sm:left-9"
        >
          <ArrowCircleLeft className="size-9 sm:size-16" />
        </button>
      </div>

      <div className="relative z-10 -mt-24 flex w-full flex-col items-center justify-center px-5 sm:flex-row sm:items-stretch">
        <div className="rounded-custom bg-light-gray shadow-ticket flex h-full w-full flex-col gap-5 p-[30px] sm:w-[520px]">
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
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 text-black">
              <MapPin /> {eventLocal?.estado} - {eventLocal?.uf}
            </div>
            <div className="flex items-center gap-1 text-black">
              <CalendarBlank className="size-4" /> {formatEventDate(event.date)}
            </div>
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center sm:block sm:w-auto">
          <div className="absolute top-1/2 size-[50px] -translate-y-1/2 rounded-full bg-black sm:-translate-1/2" />
          <div className="absolute top-1/2 min-w-full -translate-y-1/2 border-[2px] border-dashed border-black sm:h-[90%] sm:min-w-auto sm:-translate-1/2" />
        </div>

        <div className="rounded-custom bg-light-gray shadow-ticket flex w-full flex-col items-center justify-center gap-4 p-[30px] sm:w-[272px]">
          <span className="flex items-center gap-1">
            <Ticket /> Ingressos{" "}
            {isTicketsSold
              ? "Esgotados"
              : isEventActive
                ? "Disponíveis"
                : "Indisponíveis"}
          </span>

          <Button
            disabled={!isEventActive || isTicketsSold}
            className={cn("", {
              ["border-0 bg-[#555555] hover:bg-[#494949]"]:
                !isEventActive || isTicketsSold
            })}
            onClick={handleBuyTicket}
          >
            Comprar Ingressos
          </Button>

          <div className="flex w-full max-w-[180px] items-center gap-1">
            <div className="flex-1 border border-black" />
            <div className="size-[10px] rounded-full bg-black" />
            <div className="flex-1 border border-black" />
          </div>

          <ul className="flex items-center gap-3">
            <Link href="/">
              <li>
                <InstagramLogo className="size-6" />
              </li>
            </Link>
            <Link href="/">
              <li>
                <FacebookLogo className="size-6" />
              </li>
            </Link>
            <Link href="/">
              <li>
                <LinkedinLogo className="size-6" />
              </li>
            </Link>
          </ul>
        </div>
      </div>

      <div className="flex flex-col-reverse place-content-center gap-10 px-5 pt-14 md:grid md:grid-cols-[480px_282px]">
        <div className="flex flex-col">
          <span className="pb-3 text-lg font-bold text-white sm:text-[2rem] sm:font-normal md:pb-10">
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
          <span className="pb-3 text-lg font-bold text-white sm:text-[2rem] sm:font-normal md:pb-10">
            Organizador
          </span>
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

            <div className="flex flex-col break-words">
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

      <div className="w-full px-5">
        <EventsSection
          title="Você também pode gostar"
          seeMoreHref="/events"
          events={moreEvents}
          emptyMessage=" Não há outros eventos relacionados"
          showEventTag
          containerClassname="lg:grid-cols-3 md:grid-cols-3 gap-x-10 gap-y-[50px]"
          isEventsLoading={isMoreEventsLoading}
          errorMessage={isMoreEventsError}
        />
      </div>
    </main>
  );
}
