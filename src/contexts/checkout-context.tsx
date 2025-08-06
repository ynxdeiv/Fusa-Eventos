"use client";

import { CheckoutStepsEnum, TicketType } from "@/types";
import { createContext, ReactNode, useEffect, useState } from "react";

export interface CheckoutTicketsType extends TicketType {
  total: number;
}

export interface CheckoutEventsType {
  eventId: string;
  eventName: string;
  tickets: CheckoutTicketsType[];
}

interface BuyerType {
  name: string;
  email: string;
  cpf: string;
  age: number;
}

interface CheckoutContextType {
  events: CheckoutEventsType[];
  buyer: BuyerType;
  total: number;
  currentStep: CheckoutStepsEnum;
  handleSetBuyer: (user: Partial<BuyerType>) => void;
  handleUpdateTicket: (ticketId: string, quantity: number) => void;
  handleAddEvent: (event: CheckoutEventsType) => void;
  handleChangeCurrentStep: (step: CheckoutStepsEnum) => void;
  resetCheckout: () => void;
}

const initialValues: CheckoutContextType = {
  events: [],
  buyer: {
    name: "",
    email: "",
    cpf: "",
    age: 0
  },
  total: 0,
  currentStep: CheckoutStepsEnum.TICKET_SELECT,
  handleSetBuyer: () => {},
  handleUpdateTicket: () => {},
  handleAddEvent: () => {},
  handleChangeCurrentStep: () => {},
  resetCheckout: () => {}
};

export const CheckoutContext =
  createContext<CheckoutContextType>(initialValues);

interface CheckoutContextProviderProps {
  children: ReactNode;
}

export function CheckoutContextProvider({
  children
}: CheckoutContextProviderProps) {
  const [events, setEvents] = useState<CheckoutEventsType[]>([]);
  const [buyer, setBuyer] = useState<BuyerType>(initialValues.buyer);
  const [total, setTotal] = useState(0);
  const [currentStep, setCurrentStep] = useState<CheckoutStepsEnum>(
    CheckoutStepsEnum.TICKET_SELECT
  );

  function resetCheckout() {
    setEvents([]);
    setBuyer(initialValues.buyer);
    setTotal(0);
    setCurrentStep(CheckoutStepsEnum.TICKET_SELECT);
  }

  function handleSetBuyer(user: Partial<BuyerType>) {
    setBuyer((prev) => ({
      ...prev,
      ...user
    }));
  }

  function handleChangeCurrentStep(step: CheckoutStepsEnum) {
    setCurrentStep(step);
  }

  function handleAddEvent(event: CheckoutEventsType) {
    setEvents((prev) => {
      if (prev.some((item) => item.eventId === event.eventId)) {
        return prev;
      }
      return [...prev, event];
    });
  }

  function handleUpdateTicket(ticketId: string, quantity: number) {
    const newEvents = events.map((event) => {
      return {
        ...event,
        tickets: event.tickets.map((ticket) => {
          if (ticket.id === ticketId) {
            return {
              ...ticket,
              quantity
            };
          }
          return ticket;
        })
      };
    });

    setEvents(newEvents);
  }

  function calculateTotal() {
    const newTotal = events.reduce(
      (prev, curr) =>
        prev +
        curr.tickets.reduce(
          (ticketPrev, ticketCurr) =>
            ticketPrev + ticketCurr.quantity * ticketCurr.price,
          0
        ),
      0
    );

    setTotal(newTotal);
  }

  useEffect(() => {
    calculateTotal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events]);

  return (
    <CheckoutContext.Provider
      value={{
        buyer,
        events,
        total,
        currentStep,
        handleSetBuyer,
        handleUpdateTicket,
        handleAddEvent,
        handleChangeCurrentStep,
        resetCheckout
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}
