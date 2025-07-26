import { ErrorMessage } from "@/components/error-message";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CreateEventFormHandlerType } from "@/types";

export function EventDescriptionForm({ form }: CreateEventFormHandlerType) {
  const {
    register,
    formState: { errors }
  } = form;

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor="description">Descrição</Label>
      <Textarea
        className="h-full max-h-[74px] max-w-full resize-none p-3 text-xs"
        placeholder="Descreva seu evento (máximo 300 caracteres)"
        id="description"
        {...register("description")}
        aria-invalid={!!errors.description}
      />
      <ErrorMessage
        isError={!!errors.description}
        message={errors.description?.message}
      />
    </div>
  );
}
