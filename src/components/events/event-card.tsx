import { getCepData } from "@/lib/routes";
import { cn, formatEventDate } from "@/lib/utils";
import { Event } from "@/types";
import Image from "next/image";
import { useEffect, useState } from "react";

interface EventCardProps {
  event: Event;
  showTags?: boolean;
}

export function EventCard({ event, showTags = false }: EventCardProps) {
  const [eventLocal, setEventLocal] = useState("");

  async function handleGetCepData(rawCep: string) {
    const response = await getCepData(rawCep);
    const local = response?.data;

    setEventLocal(`${local.logradouro}, ${local.localidade} - ${local.uf}`);
  }

  useEffect(() => {
    if (event.cep) {
      handleGetCepData(event.cep);
    }
  }, [event]);

  return (
    <article className="flex flex-col gap-5">
      <Image
        src={event.image}
        alt="alt temporario"
        width={376}
        height={204}
        className={cn("h-[204px] w-full rounded-[20px] object-cover", {
          ["h-[169px]"]: !showTags
        })}
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-col">
          <h2 className="truncate text-2xl font-bold text-white">
            {event.name}
          </h2>
          <span className="truncate text-xl font-normal text-white">
            {eventLocal}
          </span>
          <time
            className="text-base font-normal text-white"
            dateTime={event.date}
          >
            {formatEventDate(event.date)}
          </time>
        </div>

        {showTags && (
          <div className="bg-gradient-blue self-start rounded-[20px] p-[10px]">
            <span className="text-xs font-semibold text-white">
              {event.category}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
