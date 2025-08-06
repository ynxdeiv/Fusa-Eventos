import { TextField } from "@/components/form/text-field";
import { PlusCircle } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn, formatCPF, formatTicketErrors } from "@/lib/utils";
import { PersonalDataSchemaType } from "@/schemas/schemas";
import { Controller, UseFormReturn } from "react-hook-form";
import { TicketSummary } from "./ticket-summary";
import { EventResponse, OrderErrorResponse } from "@/types";
import { Spinner } from "@/components/ui/spinner";
import { useCart } from "@/hooks/use-cart";
import { useCheckout } from "@/hooks/use-checkout";
import { AxiosError } from "axios";

interface PersonalDataFormProps {
  handleOnSuccess: (data: PersonalDataSchemaType) => void;
  event: EventResponse | undefined;
  form: UseFormReturn<PersonalDataSchemaType>;
  onOrderLoading: boolean;
  isCartCheckout?: boolean;
  isOrderError?: boolean;
  orderError?: AxiosError;
}

export function PersonalDataFormStep({
  handleOnSuccess,
  event: eventResponse,
  form,
  onOrderLoading = false,
  isCartCheckout = false,
  isOrderError = false,
  orderError
}: PersonalDataFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid: isFormValid }
  } = form;

  const { addItemToCart, cart } = useCart();
  const { events: checkoutEvents } = useCheckout();

  function handleOnSubmit(data: PersonalDataSchemaType) {
    handleOnSuccess(data);
  }

  function handleAddToCart(eventId: string, eventName: string) {
    if (checkoutEvents.length === 1) {
      addItemToCart({
        eventId,
        eventName,
        tickets: checkoutEvents[0].tickets
      });
    }
  }

  if (!eventResponse && !isCartCheckout) return;

  const event = eventResponse?.data[0];

  if (!event && !isCartCheckout) return;

  const errorData = orderError?.response?.data as OrderErrorResponse;

  return (
    <form
      className="flex h-full flex-col gap-[50px] md:flex-row"
      onSubmit={handleSubmit(handleOnSubmit)}
    >
      <div className="flex h-full w-full flex-col gap-5 md:w-[318px]">
        <h5 className="text-2xl font-semibold text-white">Suas informações</h5>
        <TextField
          label="Nome Completo"
          placeholder="Insira seu nome completo"
          error={!!errors.buyerName}
          errorMessage={errors.buyerName?.message}
          id="buyerName"
          {...register("buyerName")}
        />

        <Controller
          control={control}
          name="buyerCpf"
          render={({ field: { value, onChange, ...rest } }) => {
            return (
              <TextField
                label="CPF"
                placeholder="Insira seu CPF"
                error={!!errors.buyerCpf}
                errorMessage={errors.buyerCpf?.message}
                id="cpf"
                value={formatCPF(value ?? "")}
                maxLength={14}
                onChange={(e) => {
                  const cpfOnlyNumbers = e.target.value.replace(/\D/g, "");
                  onChange(cpfOnlyNumbers);
                }}
                {...rest}
              />
            );
          }}
        />

        <TextField
          label="Seu Email"
          placeholder="Insira seu email aqui"
          error={!!errors.buyerEmail}
          errorMessage={errors.buyerEmail?.message}
          id="email"
          type="email"
          {...register("buyerEmail")}
        />

        <Controller
          control={control}
          name="buyerAge"
          render={({ field: { value, onChange, ...rest } }) => (
            <TextField
              label="Idade"
              error={!!errors.buyerAge}
              errorMessage={errors.buyerAge?.message}
              id="age"
              type="number"
              placeholder="Sua idade"
              {...rest}
              value={String(value)}
              onChange={(e) => onChange(Number(e.target.value))}
            />
          )}
        />

        {isOrderError && errorData && (
          <div className="rounded-[12px] bg-[#E44040] p-3 text-center">
            {formatTicketErrors(errorData.errors, isCartCheckout)}
          </div>
        )}
      </div>

      <Separator
        orientation="vertical"
        className="hidden min-h-[411px] bg-white md:block"
      />

      <div className="relative">
        <TicketSummary event={event} isCartCheckout={isCartCheckout} />
        <div className="absolute -bottom-3 left-0 flex w-full items-center justify-center gap-[7px]">
          {checkoutEvents.length === 1 && event && (
            <Button
              type="button"
              disabled={!!cart?.find((item) => item.eventId === event.id)}
              className={cn(
                "bg-secondary flex w-[140px] items-center gap-1 border-0 text-xl font-semibold",
                {
                  ["bg-[#555555] hover:bg-[#555555]"]: cart?.find(
                    (item) => item.eventId === event.id
                  )
                }
              )}
              onClick={() => handleAddToCart(event.id, event.name)}
            >
              <PlusCircle className="min-h-6 min-w-6" />
              Carrinho
            </Button>
          )}
          <Button
            type="submit"
            disabled={onOrderLoading}
            className={cn(
              "bg-secondary w-[189px] border-0 text-xl font-semibold",
              {
                ["bg-[#555555] hover:bg-[#555555]"]: !isFormValid
              }
            )}
          >
            {onOrderLoading ? <Spinner /> : "Finalizar compra"}
          </Button>
        </div>
      </div>
    </form>
  );
}
