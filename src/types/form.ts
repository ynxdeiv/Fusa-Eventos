import { UseFormReturn } from "react-hook-form";
import { CreateSchemaType } from "@/schemas/create-event.schema";

export interface CreateEventFormHandlerType {
  form: UseFormReturn<CreateSchemaType>;
}
