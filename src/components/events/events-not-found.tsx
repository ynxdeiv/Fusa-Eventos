"use client";

import { Button } from "@/components/ui/button";
import { useMediaQuery } from "react-responsive";
import { Refresh } from "../icons";

export default function EventsEmpty() {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  return (
    <div
      className={`bg-primary mt-5 flex flex-col items-center justify-center gap-6 overflow-y-auto rounded-xl p-6 text-center text-white shadow-lg ${isMobile ? "h-[683px] w-full max-w-[95vw]" : "md:h-[890px] md:w-[1367px]"}`}
    >
      <h2 className={`${isMobile ? "text-2xl" : "text-3xl"} font-semibold`}>
        Nenhum evento encontrado
      </h2>
      <div className="bg-opacity-20 flex items-center justify-center rounded-full">
        <Refresh
          className={`${isMobile ? "h-10 w-10" : "h-40 w-40"} text-primary`}
        />
      </div>

      <p
        className={`max-w-xs ${isMobile ? "px-2 text-base" : "max-w-lg text-lg"} text-white/80`}
      >
        Parece que não há nenhum evento cadastrado no momento. Tente atualizar
        ou retorne mais tarde.
      </p>
      <Button
        variant="default"
        className={`${isMobile ? "mt-4 px-6 py-2 text-sm" : "mt-4 px-8 py-3 text-base"}`}
        onClick={() => window.location.reload()}
      >
        Recarregar
      </Button>
    </div>
  );
}
