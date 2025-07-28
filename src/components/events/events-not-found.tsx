"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMediaQuery } from "react-responsive";

export default function EventsEmpty() {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  return (
    <div
      className={`bg-primary mt-5 flex flex-col items-center justify-center gap-6 overflow-y-auto rounded-xl p-6 text-center text-white shadow-lg ${isMobile ? "h-[400px] w-full max-w-[95vw]" : "md:h-[890px] md:w-[1367px]"}`}
    >
      <div className="bg-opacity-20 flex items-center justify-center rounded-full bg-white p-6">
        <RefreshCw
          className={`${isMobile ? "h-10 w-10" : "h-12 w-12"} text-primary`}
        />
      </div>
      <h2 className={`${isMobile ? "text-2xl" : "text-3xl"} font-semibold`}>
        Nenhum evento encontrado
      </h2>
      <p
        className={`max-w-xs ${isMobile ? "px-2 text-base" : "max-w-lg text-lg"} text-white/80`}
      >
        Parece que não há eventos para mostrar no momento. Tente atualizar ou
        volte mais tarde.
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
