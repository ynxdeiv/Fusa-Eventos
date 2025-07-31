import { ErrorMessage } from "@/components/error-message";
import { TextField } from "@/components/form/text-field";
import { CreateEventFormHandlerType } from "@/types";
import { Controller } from "react-hook-form";
import { CepInput } from "../cep-input";
import { getCepData } from "@/lib/routes";
import { Label } from "@/components/ui/label";

export function EventLocationForm({ form }: CreateEventFormHandlerType) {
  const {
    control,
    formState: { errors },
    register,
    setValue
  } = form;

  async function handleGetCepData(rawCep: string) {
    const cep = await getCepData(rawCep);

    if (cep) {
      setValue("city", cep.localidade);
      setValue("neighborhood", cep.bairro);
      setValue("street", cep.logradouro);
      setValue("complement", cep.complemento);
    }
  }

  return (
    <div className="xs:grid-cols-2 grid grid-cols-1 gap-5 sm:grid-cols-4 sm:gap-x-16 sm:gap-y-10">
      <div className="flex flex-col gap-1">
        <Label htmlFor="cep">CEP</Label>
        <Controller
          control={control}
          name="cep"
          render={({ field: { onChange, value, ...rest } }) => {
            return (
              <CepInput
                {...rest}
                onChangeValue={(val) => {
                  onChange(val);
                  handleGetCepData(val);
                }}
                value={value}
                id="cep"
                error={!!errors.cep}
              />
            );
          }}
        />
        <ErrorMessage isError={!!errors.cep} message={errors.cep?.message} />
      </div>

      <TextField
        type="text"
        label="Cidade"
        placeholder="Cidade"
        id="city"
        {...register("city")}
        error={!!errors.city}
        errorMessage={errors.city?.message}
      />

      <TextField
        type="text"
        label="Bairro"
        placeholder="Bairro"
        id="neighborhood"
        {...register("neighborhood")}
        error={!!errors.neighborhood}
        errorMessage={errors.neighborhood?.message}
      />

      <TextField
        type="text"
        label="Rua"
        placeholder="Rua"
        id="street"
        {...register("street")}
        error={!!errors.street}
        errorMessage={errors.street?.message}
      />

      <TextField
        type="text"
        label="Complemento"
        placeholder="Complemento"
        id="complement"
        {...register("complement")}
        error={!!errors.complement}
        errorMessage={errors.complement?.message}
      />

      <Controller
        control={control}
        name="addressNumber"
        render={({ field: { value, onChange, ...rest } }) => {
          return (
            <TextField
              type="number"
              label="Número"
              placeholder="N°"
              id="addressNumber"
              className="max-w-[64px]"
              {...rest}
              value={String(value)}
              onChange={(e) => onChange(Number(e.target.value))}
              error={!!errors.addressNumber}
              errorMessage={errors.addressNumber?.message}
            />
          );
        }}
      />
    </div>
  );
}
