import { useGetEventById } from "@/hooks/use-get-event-by-id";
import { getCepData } from "@/lib/routes";
import { TicketType, TicketTypeEnum } from "@/types";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Calendar, LocationPin } from "../icons";
import { formatCurrency, formatDateWithPeriod } from "@/lib/utils";
import { DeleteCartItemDialog } from "./delete-item-cart-dialog";

interface CartItemProps {
  eventId: string;
  ticketTypes: TicketType[];
  handleOnRemove: (id: string) => void;
}

const typeFormatted = {
  [TicketTypeEnum.CASADINHA]: "Casadinha",
  [TicketTypeEnum.INTEIRA]: "Inteira",
  [TicketTypeEnum.MEIA]: "Meia"
};

export function CartItem({
  eventId,
  ticketTypes,
  handleOnRemove
}: CartItemProps) {
  const { data, isLoading, isSuccess } = useGetEventById({ id: eventId });
  const [eventLocal, setEventLocal] = useState("");

  async function handleGetCepData(rawCep: string) {
    const cep = await getCepData(rawCep);

    if (cep) {
      setEventLocal(cep.logradouro);
    }
  }

  useEffect(() => {
    if (isSuccess && data?.data[0]) {
      handleGetCepData(data.data[0].cep);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

  if (isLoading || !data) return;

  const event = data.data[0];

  const total = ticketTypes.reduce(
    (prev, curr) => prev + curr.quantity * curr.price,
    0
  );

  return (
    <article className="bg-admin rounded-custom flex w-full flex-col items-start justify-between gap-9 px-0 pt-0 pb-6 lg:flex-row lg:items-center lg:px-5 lg:py-6">
      <Image
        src={event.image}
        width={226}
        height={127}
        alt={event.name}
        className="border-primary h-full max-h-[200px] w-full max-w-full rounded-[8px] border-[5px] object-cover lg:max-h-[127px] lg:max-w-[226px]"
      />
      <section className="flex max-w-full items-center gap-5 px-5 lg:max-w-[194px] lg:px-0">
        <div className="flex w-full flex-col gap-2">
          <span className="rounded-custom text-admin self-start bg-white px-2 py-1 text-xs">
            {event.category}
          </span>

          <span className="w-full truncate text-xl font-bold text-white">
            {event.name}
          </span>

          <ul className="flex flex-col gap-3">
            <li className="flex items-center gap-[10px] truncate text-white">
              <LocationPin /> {eventLocal}
            </li>
            <li className="flex items-center gap-[10px] text-white">
              <Calendar className="min-h-5 min-w-5" />{" "}
              {formatDateWithPeriod(new Date(event.date))}
            </li>
          </ul>
        </div>
      </section>

      <section className="flex h-full w-full max-w-full flex-col justify-between px-5 lg:max-w-[240px] lg:px-0">
        <div className="flex h-full flex-col pb-10">
          <h6 className="text-sm font-semibold text-white">Resumo da compra</h6>
          <ul className="flex flex-col">
            {ticketTypes.map((ticket) => {
              if (ticket.quantity > 0) {
                return (
                  <li
                    key={ticket.name}
                    className="flex items-center justify-between text-xs text-white"
                  >
                    {ticket.quantity}x Ingresso {typeFormatted[ticket.name]}
                    <b className="font-semibold">
                      {formatCurrency(ticket.price * ticket.quantity)}
                    </b>
                  </li>
                );
              }
            })}
          </ul>
        </div>
        <div className="flex h-full flex-col justify-between gap-7 border-t border-white pt-4">
          <div className="flex w-full items-center justify-between text-white">
            <h6 className="text-xl font-bold">Total</h6>
            <span className="text-xl font-semibold">
              {formatCurrency(total)}
            </span>
          </div>

          <DeleteCartItemDialog
            description={`Esta ação irá deletar o evento: ${event.name} do seu carrinho.`}
            handleOnDelete={() => handleOnRemove(eventId)}
          >
            <button
              type="button"
              className="self-end text-xs text-white underline"
            >
              Remover
            </button>
          </DeleteCartItemDialog>
        </div>
      </section>
    </article>
  );
}
