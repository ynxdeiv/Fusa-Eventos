import { CheckCircle } from "@/components/icons";
import { useCheckout } from "@/hooks/use-checkout";
import { cn } from "@/lib/utils";
import { CheckoutStepsEnum } from "@/types";

export function ProgressStepper() {
  const { currentStep: activeStep } = useCheckout();
  const steps = ["Escolha seu ingresso", "Dados do comprador", "Pagamento"];
  return (
    <ul className="mx-auto flex items-center gap-[10px]">
      {steps.map((step, index) => {
        return (
          <li key={step} className="flex items-center gap-[10px]">
            {index > 0 && (
              <div
                className={cn("w-6 border border-white", {
                  ["border-[#B7B7B7]/50"]: index > activeStep
                })}
              />
            )}

            {activeStep > index ||
            activeStep === CheckoutStepsEnum.TICKET_PURCHASED ? (
              <CheckCircle />
            ) : (
              <div
                className={cn("bg-secondary size-4 rounded-full", {
                  ["bg-[#B7B7B7]/50"]: activeStep !== index
                })}
              />
            )}

            <span
              className={cn("text-sm font-semibold text-white", {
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
