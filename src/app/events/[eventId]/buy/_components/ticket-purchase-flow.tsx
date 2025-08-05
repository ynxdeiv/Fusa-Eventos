"use client";

import { ArrowCircleLeft } from "@/components/icons";
import { ProgressStepper } from "./progress-steper";
import { PersonalDataFormStep } from "./personal-data-form-step";
import { TicketPurchasedStep } from "./ticket-purchased-step";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { TicketSelectStep } from "./ticket-select-step";
import { useGetEventById } from "@/hooks/use-get-event-by-id";
import { useCheckout } from "@/hooks/use-checkout";
import { useForm } from "react-hook-form";
import { personalDataSchema, PersonalDataSchemaType } from "@/schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOrder } from "@/hooks/use-order";
import { CheckoutStepsEnum, PurchaseRequest } from "@/types";
import { Spinner } from "@/components/ui/spinner";

export function TicketPurchaseFlow() {
  const { back } = useRouter();
  const [step, setStep] = useState(1);
  const { checkout } = useCheckout();
  const { eventId } = useParams();
  const { handleChangeCheckout } = useCheckout();

  const {
    mutate,
    isSuccess: onOrderSuccess,
    isPending: onOrderLoading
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
      items: checkout.tickets
        .filter((ticket) => ticket.quantity > 0)
        .map((ticket) => {
          return {
            quantity: ticket.quantity,
            ticketTypeId: ticket.id
          };
        })
    };

    mutate(orderBody);
  }

  function handleOnSelectdTickets() {
    setStep(2);
  }

  function handleGetStepComponent() {
    switch (step) {
      case 1:
        return (
          <TicketSelectStep
            handleOnSelected={handleOnSelectdTickets}
            event={eventResponse}
          />
        );
      case 2:
        return (
          <PersonalDataFormStep
            form={form}
            handleOnSuccess={handleOnBuy}
            event={eventResponse}
            onOrderLoading={onOrderLoading}
          />
        );
      case 3:
        return <TicketPurchasedStep event={eventResponse} />;
      default:
        return (
          <div className="bg-destructive rounded-custom flex items-center justify-center p-4 font-semibold text-white">
            Erro interno.
          </div>
        );
    }
  }

  function handleBack() {
    if (step === 1) {
      back();
    } else if (step === 2) {
      setStep(1);
    }
  }

  useEffect(() => {
    if (onOrderSuccess) {
      setStep(3);
    }
  }, [onOrderSuccess]);

  useEffect(() => {
    if (isEventSuccess && eventResponse) {
      const event = eventResponse.data[0];

      const prevCheckout = {
        eventId: event.id,
        currentStep: CheckoutStepsEnum.TICKET_SELECT,
        tickets: event.ticketTypes.map((ticket) => {
          return {
            ...ticket,
            quantity: 0,
            total: ticket.quantity
          };
        })
      };

      handleChangeCheckout(prevCheckout);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEventSuccess]);

  if (isLoading) return <Spinner />;

  return (
    <section className="bg-primary rounded-custom flex flex-col gap-5 p-5 pb-10">
      <header className="flex items-center">
        {step < 3 && (
          <button type="button" onClick={handleBack}>
            <ArrowCircleLeft className="size-10 text-white" />
          </button>
        )}

        <ProgressStepper activeStep={step} />
      </header>

      <div className="flex h-full w-full items-center justify-center gap-10 p-5">
        {handleGetStepComponent()}
      </div>
    </section>
  );
}
