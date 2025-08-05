import { Separator } from "@/components/ui/separator";
import { useCheckout } from "@/hooks/use-checkout";
import { formatCurrency } from "@/lib/utils";
import { Event, TicketTypeEnum } from "@/types";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface TicketSummaryProps {
  event: Event;
}

export function TicketSummary({ event }: TicketSummaryProps) {
  const { checkout } = useCheckout();

  const formattedDate = format(event.date, "EEEE, dd 'de' MMM - HH:mm", {
    locale: ptBR
  }).replace(/^./, (char) => char.toUpperCase());

  const typeFormatted = {
    [TicketTypeEnum.CASADINHA]: "Casadinha",
    [TicketTypeEnum.INTEIRA]: "Inteira",
    [TicketTypeEnum.MEIA]: "Meia"
  };

  return (
    <div className="relative flex h-full w-[376px] flex-col">
      <div
        className="rounded-t-custom relative min-h-[164px] w-full bg-white bg-cover bg-center bg-no-repeat pb-2"
        style={{
          backgroundImage: `url('${event.image}')`
        }}
      >
        <div className="bg-primary absolute -bottom-5 -left-5 z-[1] size-10 rounded-full" />
        <div className="bg-primary absolute -right-5 -bottom-5 z-[1] size-10 rounded-full" />
        <div className="absolute -bottom-1 z-[1] w-full border-b-4 border-dashed border-black" />
      </div>

      <div className="rounded-b-custom relative w-full bg-[#D9D9D9] px-4 pb-10 text-black">
        <h6 className="pt-4 text-xl font-bold">{event.name}</h6>
        <span className="text-base font-normal">{formattedDate}</span>

        <Separator className="my-[10px] bg-black" />

        <h6 className="pb-2 text-xl font-bold">Resumo da compra</h6>
        {checkout &&
          checkout.tickets &&
          checkout.tickets?.map((ticket) => {
            if (ticket.quantity > 0) {
              return (
                <span
                  key={ticket.name}
                  className="flex items-center justify-between"
                >
                  {ticket.quantity}x Ingresso {typeFormatted[ticket.name]}
                  <b className="font-semibold">
                    {formatCurrency(ticket.price * ticket.quantity)}
                  </b>
                </span>
              );
            }
          })}

        <Separator className="my-[10px] bg-black" />

        <div className="flex w-full items-center justify-between">
          <h6 className="text-xl font-bold">Total</h6>
          <span className="text-xl font-semibold">
            {formatCurrency(checkout.total)}
          </span>
        </div>
      </div>
    </div>
  );
}
