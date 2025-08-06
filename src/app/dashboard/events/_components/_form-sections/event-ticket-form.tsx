import { ErrorMessage } from "@/components/error-message";
import { TextField } from "@/components/form/text-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreateEventFormHandlerType, TicketTypeEnum } from "@/types";
import { Controller, useFieldArray } from "react-hook-form";

export function EventTicketForm({ form }: CreateEventFormHandlerType) {
  const {
    control,
    formState: { errors }
  } = form;

  const { fields } = useFieldArray({
    control: control,
    name: "ticketTypes"
  });

  return (
    <div className="flex flex-col gap-[30px]">
      <span className="xs:text-[2.5rem] text-[1.75rem] text-white">
        Ingressos
      </span>
      <div className="flex w-full flex-col gap-12">
        {fields.map((field, index) => {
          const typeFormatted = {
            [TicketTypeEnum.CASADINHA]: "Casadinha",
            [TicketTypeEnum.INTEIRA]: "Inteira",
            [TicketTypeEnum.MEIA]: "Meia"
          };
          return (
            <div
              key={field.id}
              className="xs:grid-cols-[repeat(2,140px)] grid grid-cols-1 gap-2 sm:grid-cols-[repeat(3,140px)] md:gap-16"
            >
              <Controller
                control={control}
                name={`ticketTypes.${index}.name`}
                render={({ field: { value } }) => {
                  return (
                    <TextField
                      disabled
                      error={!!errors.ticketTypes?.[index]?.name}
                      errorMessage={errors.ticketTypes?.[index]?.name?.message}
                      id="tipo"
                      label="Tipo"
                      value={typeFormatted[value]}
                    />
                  );
                }}
              />

              <Controller
                control={control}
                name={`ticketTypes.${index}.quantity`}
                render={({ field: { value, onChange, ...rest } }) => {
                  return (
                    <TextField
                      type="number"
                      label="Quantidade"
                      placeholder="Ex.: 100"
                      id="ticketNumber"
                      {...rest}
                      value={String(value)}
                      onChange={(e) => onChange(Number(e.target.value))}
                      error={!!errors.ticketTypes?.[index]?.quantity}
                      errorMessage={
                        errors.ticketTypes?.[index]?.quantity?.message
                      }
                    />
                  );
                }}
              />

              <div className="flex flex-col gap-1">
                <Label htmlFor="ticketPrice">Valor</Label>
                <div className="relative w-full">
                  <span className="absolute top-1/2 left-[10px] mt-[1px] -translate-y-1/2 text-white/55">
                    R$
                  </span>

                  <Controller
                    control={control}
                    name={`ticketTypes.${index}.price`}
                    render={({ field: { value, onChange, ...rest } }) => {
                      return (
                        <Input
                          type="number"
                          id="ticketPrice"
                          className="pl-9"
                          {...rest}
                          value={String(value)}
                          onChange={(e) => onChange(Number(e.target.value))}
                          aria-invalid={!!errors.ticketTypes?.[index]?.price}
                        />
                      );
                    }}
                  />
                </div>
                <ErrorMessage
                  isError={!!errors.ticketTypes?.[index]?.price}
                  message={errors.ticketTypes?.[index]?.price?.message}
                />
              </div>
            </div>
          );
        })}
      </div>
      <ErrorMessage
        isError={!!errors.ticketTypes}
        message={errors.ticketTypes?.root?.message}
      />
    </div>
  );
}

// interface AddTicketProps {
//   children: React.ReactNode;
//   handleOnAddTicket: (ticket: TicketTypeEnum) => void;
// }

// function AddTicket({ children, handleOnAddTicket }: AddTicketProps) {
//   return (
//     <Popover>
//       <PopoverTrigger asChild>{children}</PopoverTrigger>
//       <PopoverContent>Place content for the popover here.</PopoverContent>
//     </Popover>
//   );
// }
