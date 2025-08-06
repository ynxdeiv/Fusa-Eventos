import { Separator } from "@/components/ui/separator";
import { useCheckout } from "@/hooks/use-checkout";
import { cn, formatCurrency } from "@/lib/utils";
import { Event, TicketTypeEnum } from "@/types";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface TicketSummaryProps {
  event: Event | undefined;
  isCartCheckout?: boolean;
}

export function TicketSummary({ event, isCartCheckout }: TicketSummaryProps) {
  const { events: checkoutEvents, total: checkoutTotal } = useCheckout();

  const formattedDate = event
    ? format(event.date, "EEEE, dd 'de' MMM - HH:mm", {
        locale: ptBR
      }).replace(/^./, (char) => char.toUpperCase())
    : "";

  const typeFormatted = {
    [TicketTypeEnum.CASADINHA]: "Casadinha",
    [TicketTypeEnum.INTEIRA]: "Inteira",
    [TicketTypeEnum.MEIA]: "Meia"
  };

  return (
    <div className="relative flex h-full w-full flex-col md:w-[376px]">
      <div
        className="rounded-t-custom relative flex h-full min-h-[164px] w-full items-center justify-center bg-[#D9D9D9] bg-cover bg-center bg-no-repeat pb-2"
        style={{
          backgroundImage: `url('${event?.image}')`
        }}
      >
        {isCartCheckout && (
          <span className="font-zendots text-primary xs:text-8xl text-6xl">
            Fusa
          </span>
        )}
        <div className="bg-primary absolute -bottom-5 -left-5 z-[1] size-10 rounded-full" />
        <div className="bg-primary absolute -right-5 -bottom-5 z-[1] size-10 rounded-full" />
        <div className="absolute -bottom-1 z-[1] w-full border-b-4 border-dashed border-black" />
      </div>

      <div className="rounded-b-custom relative w-full bg-[#D9D9D9] px-4 pb-10 text-black">
        {!isCartCheckout && (
          <>
            <h6 className="pt-4 text-xl font-bold">{event?.name}</h6>
            <span className="text-base font-normal">{formattedDate}</span>

            <Separator className="my-[10px] bg-black" />
          </>
        )}

        <h6
          className={cn("pb-2 text-xl font-bold", {
            ["pt-3"]: isCartCheckout
          })}
        >
          Resumo da compra
        </h6>

        <ul
          className={cn("", {
            ["flex flex-col gap-2"]: isCartCheckout
          })}
        >
          {checkoutEvents.map((item) => {
            return (
              <li key={item.eventId}>
                {isCartCheckout && (
                  <span className="flex w-full flex-1 border-t border-black pt-2 text-base font-bold text-black">
                    {item.eventName}
                  </span>
                )}
                {item.tickets.map((ticket) => {
                  if (ticket.quantity > 0) {
                    return (
                      <span
                        key={ticket.id}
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
              </li>
            );
          })}
        </ul>

        <Separator className="my-[10px] bg-black" />

        <div className="flex w-full items-center justify-between">
          <h6 className="text-xl font-bold">Total</h6>
          <span className="text-xl font-semibold">
            {formatCurrency(checkoutTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
