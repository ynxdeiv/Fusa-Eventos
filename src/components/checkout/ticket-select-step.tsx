import { CaretRight } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { TicketSummary } from "./ticket-summary";
import { useCheckout } from "@/hooks/use-checkout";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { TicketCounter } from "./ticket-counter";
import { EventResponse } from "@/types";

interface TicketSelectStepProps {
  handleOnSelected: () => void;
  event: EventResponse | undefined;
}

export function TicketSelectStep({
  handleOnSelected,
  event: eventResponse
}: TicketSelectStepProps) {
  const { events: checkoutEvents, handleUpdateTicket } = useCheckout();

  function handleOnTicketQuantityChange(
    ticketId: string,
    ticketQuantity: number
  ) {
    handleUpdateTicket(ticketId, ticketQuantity);
  }

  if (!eventResponse) return;

  const event = eventResponse.data[0];

  if (!event) return;

  const weekDay = format(event.date, "EEEE", { locale: ptBR });
  const dayMonth = format(event.date, "d MMM", { locale: ptBR });
  const time = format(event.date, "HH:mm");

  const isTicketSelected = checkoutEvents.every((event) =>
    event.tickets.every((ticket) => ticket.quantity <= 0)
  );

  if (checkoutEvents.length !== 1) return;

  return (
    <form className="flex h-full w-full flex-col gap-10 md:flex-row">
      <div className="flex h-full flex-col gap-[30px]">
        <h6 className="text-2xl font-semibold text-white">Data do evento</h6>
        <div className="bg-secondary flex flex-col items-center justify-center self-start rounded-[10px] p-[10px]">
          <small className="text-[10px] font-semibold text-white capitalize">
            {weekDay}
          </small>
          <span className="text-2xl font-semibold text-white">{dayMonth}</span>
          <small className="text-xs font-semibold text-white">{time}</small>
        </div>

        <h6 className="text-2xl font-semibold text-white">
          Escolha o tipo de ingresso
        </h6>
        <div className="flex w-full flex-col gap-[10px]">
          {checkoutEvents &&
            checkoutEvents[0] &&
            checkoutEvents[0].tickets?.map((ticket, i) => {
              return (
                <TicketCounter
                  key={i + ticket.name}
                  price={ticket.price}
                  type={ticket.name}
                  total={ticket.total}
                  sold={ticket.sold}
                  currentQuantity={ticket.quantity}
                  onQuantityChange={(value) =>
                    handleOnTicketQuantityChange(ticket.id, value)
                  }
                />
              );
            })}
        </div>
      </div>

      <div className="relative">
        <TicketSummary event={event} />

        <Button
          className="bg-secondary absolute -bottom-6 left-1/2 flex w-[160px] -translate-x-1/2 items-center gap-1 border-0 text-xl font-semibold disabled:bg-[#555555]"
          onClick={handleOnSelected}
          disabled={isTicketSelected}
        >
          Prosseguir <CaretRight className="min-h-6 min-w-6" />
        </Button>
      </div>
    </form>
  );
}
