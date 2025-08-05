import { CheckoutContext } from "@/contexts/checkout-context";
import { useContext } from "react";

export function useCheckout() {
  const context = useContext(CheckoutContext);

  return {
    ...context
  };
}
