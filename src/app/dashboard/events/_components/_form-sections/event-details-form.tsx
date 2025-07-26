import { TextField } from "@/components/form/text-field";
import { formatDate } from "@/lib/utils";
import { CreateEventFormHandlerType } from "@/types";
import { parse } from "date-fns";
import { Controller } from "react-hook-form";

export function EventDetailsForm({ form }: CreateEventFormHandlerType) {
  const {
    control,
    formState: { errors },
    register
  } = form;

  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
      <TextField
        id="name"
        type="text"
        placeholder="Insira o nome do seu evento"
        label="Nome do evento"
        error={!!errors.name}
        errorMessage={errors.name?.message}
        {...register("name")}
      />

      <Controller
        control={control}
        name="date"
        render={({ field: { value, onChange, ...rest } }) => {
          return (
            <TextField
              type="date"
              placeholder="DD/MM/AAAA"
              className="scheme-dark"
              label="Data do evento"
              id="date"
              {...rest}
              value={formatDate(value)}
              onChange={(e) => {
                onChange(parse(e.target.value, "yyyy-MM-dd", new Date()));
              }}
              error={!!errors.date}
              errorMessage={errors.date?.message}
            />
          );
        }}
      />

      <TextField
        type="time"
        placeholder="HH:MM"
        id="hour"
        {...register("hour")}
        label="Horário"
        error={!!errors.hour}
        errorMessage={errors.hour?.message}
        className="scheme-dark"
      />

      <TextField
        type="text"
        placeholder="Insira a URL da imagem"
        id="image"
        {...register("image")}
        label="Capa do Evento"
        error={!!errors.image}
        errorMessage={errors.image?.message}
      />
    </div>
  );
}
