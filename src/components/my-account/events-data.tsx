"use client";
import { Confetti, CalendarCheck, Cash } from "../icons";
import { Tag } from "lucide-react";
import { useEventData } from "@/hooks/use-get-event-info";
import { useMediaQuery } from "react-responsive";

export default function EventData() {
  const { data } = useEventData();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  const eventsArray = Array.isArray(data) ? data : [];

  const totalEvents = eventsArray.reduce((count, event) => {
    return event.id ? count + 1 : count;
  }, 0);

  const iconSize = isMobile ? 60 : 94;

  return (
    <div className="mx-auto grid w-full max-w-[520px] grid-cols-2 grid-rows-2 gap-6">
      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4 text-white">
        <Confetti width={iconSize} height={iconSize} />
        <div className="ml-4 flex flex-col">
          <p className="text-sm">
            Eventos <br />
            Criados
          </p>
          <p className="mt-2 text-lg font-semibold">{totalEvents}</p>
        </div>
      </div>
      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4">
        <CalendarCheck width={iconSize} height={iconSize} />
      </div>
      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4">
        <Tag width={iconSize} height={iconSize} color="white" />
      </div>
      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4">
        <Cash width={iconSize} height={iconSize} />
      </div>
    </div>
  );
}
