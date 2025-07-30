import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Event } from "@/types";
import { EventCard } from "./event-card";
import { cn } from "@/lib/utils";
import { Spinner } from "../ui/spinner";

interface EventsSectionProps {
  title: string;
  events: Event[] | undefined;
  seeMoreHref: string;
  emptyMessage: string;
  errorMessage?: boolean;
  showEventTag?: boolean;
  isEventsLoading?: boolean;
  containerClassname?: string;
}

export function EventsSection({
  title,
  events,
  seeMoreHref = "/events",
  emptyMessage = "Nenhum evento disponível",
  errorMessage = false,
  showEventTag = false,
  isEventsLoading = false,
  containerClassname
}: EventsSectionProps) {
  return (
    <div className="flex w-full flex-col justify-center gap-10 pt-16">
      <div className="mx-auto flex w-full max-w-[1208px] flex-col gap-10 pb-9">
        <div className="flex items-center justify-between">
          <span className="text-4xl font-bold text-white">{title}</span>

          {seeMoreHref && (
            <Link href={seeMoreHref}>
              <Button className="bg-blue rounded-custom h-8 border-0 p-[10px] hover:bg-[#006AD4]">
                Ver mais
              </Button>
            </Link>
          )}
        </div>

        {isEventsLoading && <Spinner />}
        {events && events.length > 0 ? (
          <section
            className={cn("grid grid-cols-4 gap-10", containerClassname)}
          >
            {events.map((event) => (
              <Link href={`/events/${event.id}`} key={event.id}>
                <EventCard event={event} showTags={showEventTag} />
              </Link>
            ))}
          </section>
        ) : (
          <div className="mx-auto text-lg text-white">
            {errorMessage
              ? "Não foi possível buscar esses eventos."
              : emptyMessage}
          </div>
        )}
      </div>
    </div>
  );
}
