"use client";

import { useEffect } from "react";

import { useForm } from "react-hook-form";
import { personalDataSchema, PersonalDataSchemaType } from "@/schemas/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOrder } from "@/hooks/use-order";
import { CheckoutEventsType } from "@/contexts/checkout-context";
import { useCheckout } from "@/hooks/use-checkout";
import { CheckoutStepsEnum, PurchaseRequest } from "@/types";
import { PersonalDataFormStep } from "@/components/checkout/personal-data-form-step";
import { TicketPurchasedStep } from "@/components/checkout/ticket-purchased-step";
import { ProgressStepper } from "@/components/checkout/progress-steper";
import { useCart } from "@/hooks/use-cart";
import { EmptyCart } from "@/components/user-cart/empty-cart";
import { AxiosError } from "axios";

export function CheckoutFlow() {
  const {
    handleAddEvent,
    events: checkoutEvents,
    currentStep: step,
    handleChangeCurrentStep
  } = useCheckout();

  const { cart, clearCart } = useCart();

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

  function handleGetStepComponent() {
    switch (step) {
      case CheckoutStepsEnum.CHECKOUT_DATA:
        return (
          <PersonalDataFormStep
            form={form}
            event={undefined}
            handleOnSuccess={handleOnBuy}
            onOrderLoading={onOrderLoading}
            orderError={orderError as AxiosError}
            isOrderError={isOrderError}
            isCartCheckout
          />
        );
      case CheckoutStepsEnum.TICKET_PURCHASED:
        return <TicketPurchasedStep event={undefined} isCartCheckout />;
      default:
        return (
          <div className="bg-destructive rounded-custom flex items-center justify-center p-4 font-semibold text-white">
            Erro interno.
          </div>
        );
    }
  }

  useEffect(() => {
    if (onOrderSuccess) {
      handleChangeCurrentStep(CheckoutStepsEnum.TICKET_PURCHASED);
      clearCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onOrderSuccess]);

  useEffect(() => {
    if (cart) {
      cart.map((item) => {
        const prevCheckout: CheckoutEventsType = {
          eventId: item.eventId,
          eventName: item.eventName,
          tickets: item.tickets
        };

        handleAddEvent(prevCheckout);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart]);

  useEffect(() => {
    handleChangeCurrentStep(CheckoutStepsEnum.CHECKOUT_DATA);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (cart && cart.length === 0) {
    return <EmptyCart />;
  }

  return (
    <section className="bg-primary rounded-custom flex w-full flex-col gap-5 p-5 pb-10 md:w-auto">
      <header className="flex items-center">
        <ProgressStepper />
      </header>

      <div className="flex h-full w-full items-center justify-center gap-10 p-5">
        {handleGetStepComponent()}
      </div>
    </section>
  );
}
