import { MinusCircle, PlusCircle } from "@/components/icons";
import { cn, formatCurrency } from "@/lib/utils";
import { TicketTypeEnum } from "@/types";
import { useState } from "react";

interface TicketProps {
  type: TicketTypeEnum;
  price: number;
  onQuantityChange?: (quantity: number) => void;
  total: number;
  sold: number;
  currentQuantity: number;
}

export function TicketCounter({
  price,
  type,
  onQuantityChange,
  total,
  sold,
  currentQuantity = 0
}: TicketProps) {
  const [quantity, setQuantity] = useState(currentQuantity);
  const ticketsLeft = total - sold > 0 ? total - sold : 0;

  const handleChange = (newQuantity: number) => {
    if (newQuantity >= 0 && newQuantity <= ticketsLeft) {
      setQuantity(newQuantity);
      onQuantityChange?.(newQuantity);
    }
  };

  const typeFormatted = {
    [TicketTypeEnum.CASADINHA]: "Casadinha",
    [TicketTypeEnum.INTEIRA]: "Inteira",
    [TicketTypeEnum.MEIA]: "Meia"
  };

  const isTicketAvailable = ticketsLeft > 0;
  const label = isTicketAvailable
    ? formatCurrency(Number(price))
    : "(Esgotado)";

  return (
    <div className="flex w-full items-center justify-between gap-1 md:justify-start">
      <div
        className={cn(
          "bg-secondary flex w-full max-w-full items-center justify-between gap-4 rounded-[10px] p-[10px] text-base font-semibold text-white md:w-[272px] md:gap-0",
          {
            ["bg-[#555555]"]: !isTicketAvailable
          }
        )}
      >
        <span>{typeFormatted[type]}</span>
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChange(quantity - 1)}
          disabled={quantity === 0 || !isTicketAvailable}
        >
          <MinusCircle className="text-white" />
        </button>

        <div
          className={cn(
            "bg-secondary grid size-8 place-content-center rounded-full text-base font-semibold text-white",
            {
              ["bg-[#555555]"]: !isTicketAvailable
            }
          )}
        >
          {quantity}
        </div>

        <button
          type="button"
          disabled={!isTicketAvailable}
          onClick={() => handleChange(quantity + 1)}
        >
          <PlusCircle />
        </button>
      </div>
    </div>
  );
}
