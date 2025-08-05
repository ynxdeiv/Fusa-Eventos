"use client";

import { CheckoutStepsEnum, TicketType, TicketTypeEnum } from "@/types";
import { createContext, ReactNode, useEffect, useState } from "react";

interface Tickets extends TicketType {
  total: number;
  id: string;
}

interface BuyerInfo {
  buyerEmail: string;
  buyerCPF: string;
  buyerName: string;
  buyerAge: number;
}

interface CheckoutType {
  eventId: string;
  currentStep: CheckoutStepsEnum;
  tickets: Tickets[];
  total: number;
  buyer: BuyerInfo;
}

interface CheckoutContextType {
  checkout: CheckoutType;
  handleChangeCheckout: (checkout: Partial<CheckoutType>) => void;
  updateTicketQuantity: (type: TicketTypeEnum, quantity: number) => void;
}

const initialValues: CheckoutContextType = {
  checkout: {
    eventId: "",
    currentStep: CheckoutStepsEnum.TICKET_SELECT,
    tickets: [
      {
        name: TicketTypeEnum.CASADINHA,
        quantity: 0,
        price: 0,
        total: 0,
        sold: 0,
        id: ""
      }
    ],
    total: 0,
    buyer: {
      buyerAge: 0,
      buyerCPF: "",
      buyerEmail: "",
      buyerName: ""
    }
  },
  handleChangeCheckout: () => {},
  updateTicketQuantity: () => {}
};

export const CheckoutContext =
  createContext<CheckoutContextType>(initialValues);

interface CheckoutContextProviderProps {
  children: ReactNode;
}

export function CheckoutContextProvider({
  children
}: CheckoutContextProviderProps) {
  const [checkout, setCheckout] = useState<CheckoutType>(
    initialValues.checkout
  );

  function handleChangeCheckout(updatedCheckout: Partial<CheckoutType>) {
    setCheckout((prev) => ({ ...prev, ...updatedCheckout }));
  }

  function updateTicketQuantity(type: TicketTypeEnum, quantity: number) {
    const oldTickets = checkout;

    const newTickets = oldTickets.tickets.map((item) => {
      if (item.name === type) {
        return {
          ...item,
          quantity
        };
      }

      return item;
    });

    setCheckout((prev) => ({
      ...prev,
      tickets: newTickets
    }));
  }

  function calculateTotal() {
    const total = checkout.tickets.reduce(
      (sum, ticket) => sum + ticket.quantity * ticket.price,
      0
    );

    setCheckout((prev) => ({
      ...prev,
      total
    }));
  }

  useEffect(() => {
    calculateTotal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkout.tickets]);

  return (
    <CheckoutContext.Provider
      value={{ checkout, handleChangeCheckout, updateTicketQuantity }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}
