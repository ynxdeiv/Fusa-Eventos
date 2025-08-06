"use client";

import { ArrowCircleLeft } from "@/components/icons";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

import { useGetEventById } from "@/hooks/use-get-event-by-id";
import { useForm } from "react-hook-form";
import { personalDataSchema, PersonalDataSchemaType } from "@/schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOrder } from "@/hooks/use-order";
import { Spinner } from "@/components/ui/spinner";
import { CheckoutEventsType } from "@/contexts/checkout-context";
import { useCheckout } from "@/hooks/use-checkout";
import { CheckoutStepsEnum, EventResponse, PurchaseRequest } from "@/types";
import { TicketSelectStep } from "@/components/checkout/ticket-select-step";
import { PersonalDataFormStep } from "@/components/checkout/personal-data-form-step";
import { TicketPurchasedStep } from "@/components/checkout/ticket-purchased-step";
import { ProgressStepper } from "@/components/checkout/progress-steper";
import { AxiosError } from "axios";
import { queryClient } from "@/providers/react-query-provider";

export function TicketPurchaseFlow() {
  const { back } = useRouter();
  const { eventId } = useParams();
  const {
    handleAddEvent,
    events: checkoutEvents,
    currentStep: step,
    handleChangeCurrentStep
  } = useCheckout();

  const {
    mutate,
    isSuccess: onOrderSuccess,
    isPending: onOrderLoading,
    isError: isOrderError,
    error: orderError
  } = useOrder();

  const form = useForm<PersonalDataSchemaType>({
    resolver: zodResolver(personalDataSchema),
    mode: "all"
  });

  const {
    data: eventResponse,
    isLoading,
    isSuccess: isEventSuccess
  } = useGetEventById({
    id: String(eventId)
  });

  function handleOnBuy(data: PersonalDataSchemaType) {
    const orderBody: PurchaseRequest = {
      buyerCPF: data.buyerCpf,
      buyerEmail: data.buyerEmail,
      buyerName: data.buyerName,
      items: checkoutEvents
        .flatMap((checkout) =>
          checkout.tickets.map((ticket) => {
            return {
              quantity: ticket.quantity,
              ticketTypeId: ticket.id
            };
          })
        )
        .filter((item) => item.quantity !== 0)
    };

    mutate(orderBody);
  }

  function handleOnSelectTickets() {
    handleChangeCurrentStep(CheckoutStepsEnum.CHECKOUT_DATA);
  }

  function handleGetStepComponent(event: EventResponse) {
    switch (step) {
      case CheckoutStepsEnum.TICKET_SELECT:
        return (
          <TicketSelectStep
            handleOnSelected={handleOnSelectTickets}
            event={event}
          />
        );
      case CheckoutStepsEnum.CHECKOUT_DATA:
        return (
          <PersonalDataFormStep
            form={form}
            handleOnSuccess={handleOnBuy}
            event={event}
            onOrderLoading={onOrderLoading}
            orderError={orderError as AxiosError}
            isOrderError={isOrderError}
          />
        );
      case CheckoutStepsEnum.TICKET_PURCHASED:
        return <TicketPurchasedStep event={event} />;
      default:
        return (
          <div className="bg-destructive rounded-custom flex items-center justify-center p-4 font-semibold text-white">
            Erro interno.
          </div>
        );
    }
  }

  function handleBack() {
    if (step === CheckoutStepsEnum.TICKET_SELECT) {
      back();
    } else if (step === CheckoutStepsEnum.CHECKOUT_DATA) {
      handleChangeCurrentStep(CheckoutStepsEnum.TICKET_SELECT);
    }
  }

  useEffect(() => {
    if (onOrderSuccess) {
      handleChangeCurrentStep(CheckoutStepsEnum.TICKET_PURCHASED);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onOrderSuccess]);

  useEffect(() => {
    if (isEventSuccess && eventResponse) {
      const event = eventResponse.data[0];

      const prevCheckout: CheckoutEventsType = {
        eventId: event.id,
        eventName: event.name,
        tickets: event.ticketTypes.map((ticket) => {
          return {
            ...ticket,
            quantity: 0,
            total: ticket.quantity
          };
        })
      };

      handleAddEvent(prevCheckout, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEventSuccess, eventResponse]);

  useEffect(() => {
    handleChangeCurrentStep(CheckoutStepsEnum.TICKET_SELECT);
    queryClient.invalidateQueries({
      queryKey: [eventId]
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isLoading) return <Spinner />;

  return (
    <section className="bg-primary rounded-custom flex w-full flex-col gap-5 p-5 pb-10 md:w-auto">
      <header className="flex flex-col items-start gap-5 md:flex-row md:items-center md:gap-0">
        {step < 3 && (
          <button type="button" onClick={handleBack}>
            <ArrowCircleLeft className="size-10 text-white" />
          </button>
        )}

        <ProgressStepper />
      </header>

      <div className="flex h-full w-full items-center justify-center gap-10 p-5">
        {eventResponse && handleGetStepComponent(eventResponse)}
      </div>
    </section>
  );
}
