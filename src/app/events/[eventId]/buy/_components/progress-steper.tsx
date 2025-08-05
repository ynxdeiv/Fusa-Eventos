import { CheckCircle } from "@/components/icons";
import { cn } from "@/lib/utils";

interface ProgressStepperProps {
  activeStep: number;
}

export function ProgressStepper({ activeStep }: ProgressStepperProps) {
  const steps = ["Escolha seu ingresso", "Dados do comprador", "Pagamento"];

  return (
    <ul className="mx-auto flex items-center gap-[10px]">
      {steps.map((step, index) => {
        return (
          <li key={step} className="flex items-center gap-[10px]">
            {index > 0 && (
              <div
                className={cn("w-6 border border-white", {
                  ["border-[#B7B7B7]/50"]: index > activeStep - 1
                })}
              />
            )}

            {activeStep > index + 1 || activeStep === 3 ? (
              <CheckCircle />
            ) : (
              <div
                className={cn("bg-secondary size-4 rounded-full", {
                  ["bg-[#B7B7B7]/50"]: activeStep !== index + 1
                })}
              />
            )}

            <span
              className={cn("text-sm font-semibold text-white", {
                ["text-white/50"]: activeStep < index + 1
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
