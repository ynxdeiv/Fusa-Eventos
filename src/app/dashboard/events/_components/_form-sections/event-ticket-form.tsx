import { ErrorMessage } from "@/components/error-message";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectItem } from "@/components/ui/select";
import { ticketTypes } from "@/lib/utils";
import { CreateEventFormHandlerType } from "@/types";
import { Controller } from "react-hook-form";

export function EventTicketForm({ form }: CreateEventFormHandlerType) {
  const {
    control,
    formState: { errors }
  } = form;

  return (
    <div className="flex flex-col gap-[30px]">
      <span className="xs:text-[2.5rem] text-[1.75rem] text-white">
        Ingressos
      </span>
      <div className="xs:grid-cols-[repeat(2,140px)] grid grid-cols-1 gap-9 sm:grid-cols-[repeat(3,140px)] md:gap-16">
        <Controller
          control={control}
          name="ticketType"
          render={({ field: { value, onChange } }) => {
            return (
              <SelectField
                error={!!errors.ticketType}
                errorMessage={errors.ticketType?.message}
                id="ticketType"
                label="Tipo"
                placeholder="Tipo"
                onValueChange={onChange}
                selectValue={value}
              >
                {ticketTypes.map((ticketType) => {
                  return (
                    <SelectItem
                      className="capitalize"
                      key={ticketType.value}
                      value={ticketType.value}
                    >
                      {ticketType.label}
                    </SelectItem>
                  );
                })}
              </SelectField>
            );
          }}
        />

        <Controller
          control={control}
          name="ticketNumber"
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
                error={!!errors.ticketNumber}
                errorMessage={errors.ticketNumber?.message}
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
              name="ticketPrice"
              render={({ field: { value, onChange, ...rest } }) => {
                return (
                  <Input
                    type="number"
                    id="ticketPrice"
                    className="pl-9"
                    {...rest}
                    value={String(value)}
                    onChange={(e) => onChange(Number(e.target.value))}
                    aria-invalid={!!errors.ticketPrice}
                  />
                );
              }}
            />
          </div>
          <ErrorMessage
            isError={!!errors.ticketPrice}
            message={errors.ticketPrice?.message}
          />
        </div>
      </div>
    </div>
  );
}
