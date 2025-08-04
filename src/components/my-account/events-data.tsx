"use client";
import { Confetti, CalendarCheck, Cash } from "../icons";
import { Tag } from "lucide-react";
import { useMediaQuery } from "react-responsive";

import { useCreatorStats } from "@/hooks/use-get-event-stats";

export default function EventData() {
  const { data } = useCreatorStats();

  const isMobile = useMediaQuery({ maxWidth: 767 });
  const iconSize = isMobile ? 60 : 94;

  if (!data) {
    return null;
  }

  const { eventsCreated, nextEvent, ticketsSold, earningsReceived } = data;

  return (
    <div className="mx-auto grid w-full max-w-[520px] grid-cols-2 grid-rows-2 gap-6">
      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4 text-white">
        <Confetti width={iconSize} height={iconSize} />
        <div className="ml-4 flex flex-col">
          <p className="text-sm">
            Eventos <br />
            Criados
          </p>
          <p className="mt-2 text-lg font-semibold">{eventsCreated}</p>
        </div>
      </div>

      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4">
        <CalendarCheck width={iconSize} height={iconSize} />
        <div className="ml-4 flex flex-col text-white">
          <p className="text-sm">
            Próximo <br />
            Evento
          </p>
          <p className="mt-2 max-w-[100px] truncate text-sm font-semibold">
            {nextEvent?.name ?? "Nenhum"}
          </p>
          <p className="text-xs">
            {nextEvent?.date
              ? new Date(nextEvent.date).toLocaleDateString("pt-BR")
              : ""}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4">
        <Tag width={iconSize} height={iconSize} color="white" />
        <div className="ml-4 flex flex-col text-white">
          <p className="text-sm">
            Ingressos <br />
            Vendidos
          </p>
          <p className="mt-2 text-lg font-semibold">{ticketsSold}</p>
        </div>
      </div>

      <div className="flex items-center justify-center rounded-2xl bg-white/10 p-4">
        <Cash width={iconSize} height={iconSize} />
        <div className="ml-4 flex flex-col text-white">
          <p className="text-sm">
            Ganhos <br />
            Recebidos
          </p>
          <p className="mt-2 text-lg font-semibold">R$ {earningsReceived}</p>
        </div>
      </div>
    </div>
  );
}
