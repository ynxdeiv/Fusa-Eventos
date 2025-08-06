import { CheckCircle } from "@/components/icons";
import { useCheckout } from "@/hooks/use-checkout";
import { cn } from "@/lib/utils";
import { CheckoutStepsEnum } from "@/types";

export function ProgressStepper() {
  const { currentStep: activeStep } = useCheckout();
  const steps = ["Escolha seu ingresso", "Dados do comprador", "Pagamento"];

  function hideStep(index: number) {
    return (
      (activeStep === CheckoutStepsEnum.TICKET_PURCHASED && index === 0) ||
      (activeStep === CheckoutStepsEnum.TICKET_SELECT && index === 2) ||
      (activeStep === CheckoutStepsEnum.CHECKOUT_DATA && index === 0)
    );
  }

  function hideStepBar(index: number) {
    return (
      (activeStep === CheckoutStepsEnum.TICKET_PURCHASED ||
        activeStep === CheckoutStepsEnum.CHECKOUT_DATA) &&
      index === 1
    );
  }

  return (
    <ul className="mx-auto flex items-center gap-[10px]">
      {steps.map((step, index) => {
        return (
          <li
            key={step}
            className={cn("flex items-center gap-[10px]", {
              ["hidden md:flex"]: hideStep(index)
            })}
          >
            {index > 0 && (
              <div
                className={cn("w-6 border border-white", {
                  ["border-[#B7B7B7]/50"]: index > activeStep,
                  ["hidden md:flex"]: hideStepBar(index)
                })}
              />
            )}

            {activeStep > index ||
            activeStep === CheckoutStepsEnum.TICKET_PURCHASED ? (
              <CheckCircle className="xs:size-6 size-3" />
            ) : (
              <div
                className={cn("bg-secondary xs:size-4 size-3 rounded-full", {
                  ["bg-[#B7B7B7]/50"]: activeStep !== index
                })}
              />
            )}

            <span
              className={cn("xs:text-sm text-[10px] font-semibold text-white", {
                ["text-white/50"]: activeStep < index
              })}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
