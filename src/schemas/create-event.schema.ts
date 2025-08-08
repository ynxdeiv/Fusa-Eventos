import { isDateInPast } from "@/lib/utils";
import z from "zod";
import { subDays } from "date-fns";
import { TicketTypeEnum } from "@/types";

const yesterday = subDays(new Date(), 1);

// Regex HH:mm
const timeRegex = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

const attractionsSchema = z.object({
  name: z.string()
});

const ticketsSchema = z.object({
  id: z.string().optional(),
  name: z.enum(TicketTypeEnum, { error: "Tipo de ticket inválido" }),
  price: z
    .number({ error: "Valor inválido" })
    .refine((val) => val === 0 || val > 0, {
      message: "Valor deve ser positivo"
    }),

  quantity: z
    .number({ error: "Valor inválido" })
    .refine((val) => val === 0 || Number.isInteger(val), {
      message: "Quantidade deve ser um número inteiro"
    })
    .refine((val) => val === 0 || val > 0, {
      message: "Quantidade deve ser positiva"
    })
});

export const createEventSchema = z
  .object({
    name: z.string().min(1, "Nome do evento é obrigatório"),
    date: z.date({ error: "Data inválida" }).min(yesterday, {
      error: "Data não pode ser estar no passado"
    }),
    hour: z.string({ error: "Hora é obrigatória" }).regex(timeRegex, {
      message: "Hora inválida"
    }),
    image: z.url("URL da imagem é inválida"),
    description: z
      .string()
      .min(1, "Descrição é obrigatória")
      .max(300, "Máximo de 300 caracteres"),
    cep: z
      .string({ error: "CEP inválido" })
      .min(8, "CEP é obrigatório")
      .max(8, "CEP não pode ter mais de 8 caractéres"),
    city: z.string().min(1, "Cidade é obrigatória"),
    neighborhood: z.string().min(1, "Bairro é obrigatório"),
    street: z.string().min(1, "Rua é obrigatória"),
    complement: z.string().optional(),
    addressNumber: z
      .number({ error: "Número é obrigatório" })
      .int({ error: "Número deve ser inteiro" })
      .positive("Número deve ser positivo"),
    category: z
      .string({ error: "Categoria obrigatória" })
      .min(1, "Categoria obrigatória"),
    attractions: z
      .array(attractionsSchema, {
        error: "Pelo menos uma atração é obrigatória"
      })
      .nonempty("Pelo menos uma atração é obrigatória"),
    ticketTypes: z
      .array(ticketsSchema, {
        error: "Pelo menos um tipo de ticket é obrigatório"
      })
      .refine((data) => !data.every((item) => item.quantity === 0), {
        error: "Pelo menos um ticket é obrigatório"
      })
  })
  .refine((data) => !isDateInPast(data.date, data.hour), {
    message: "A data ou o horário não pode estar no passado",
    path: ["hour"]
  });

export type CreateSchemaType = z.infer<typeof createEventSchema>;
