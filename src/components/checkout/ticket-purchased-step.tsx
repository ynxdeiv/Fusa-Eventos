import { FilePdf, Home } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { TicketSummary } from "./ticket-summary";
import { EventResponse } from "@/types";

interface TicketPurchasedStepProps {
  event: EventResponse | undefined;
  isCartCheckout?: boolean;
}

export function TicketPurchasedStep({
  event: eventResponse,
  isCartCheckout = false
}: TicketPurchasedStepProps) {
  if (!eventResponse && !isCartCheckout) return;

  const event = eventResponse?.data[0];

  if (!event && !isCartCheckout) return;

  return (
    <div className="flex h-full w-full flex-col gap-[50px] md:flex-row">
      <div className="flex h-full w-full flex-col gap-5 md:w-[309px]">
        <h5 className="text-[2rem] font-semibold text-white">
          Compra realizada com sucesso
        </h5>

        <p className="text-base font-normal text-white">
          Enviamos os ingressos para o e-mail informado. Caso não os receba em
          até 5 minutos, verifique a caixa de spam ou lixeira.
        </p>

        <Button className="bg-secondary flex max-w-[215px] items-center gap-1 text-xl">
          <FilePdf className="min-h-6 min-w-6" />
          <b>Baixar</b> ingressos
        </Button>

        <Link href="/">
          <Button className="bg-secondary flex max-w-[182px] items-center gap-1 text-xl">
            <Home className="min-h-6 min-w-6" />
            Página inicial
          </Button>
        </Link>

        <p className="pt-[10px] text-xl font-normal text-white">
          A Fusa agradece pela escolha.
        </p>
      </div>

      <Separator
        orientation="vertical"
        className="hidden min-h-[411px] bg-white md:block"
      />

      <div className="relative">
        <TicketSummary event={event} isCartCheckout={isCartCheckout} />

        <div className="bg-success absolute -bottom-6 left-1/2 mx-auto flex h-[50px] w-[206px] -translate-x-1/2 items-center justify-center rounded-[10px] px-[10px] text-xl font-semibold text-white">
          Compra finalizada
        </div>
      </div>
    </div>
  );
}
