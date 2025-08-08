import { Separator } from "@/components/ui/separator";
import { useCategories } from "@/hooks/use-categories";
import { joinDateAndHour } from "@/lib/utils";
import {
  createEventSchema,
  CreateSchemaType
} from "@/schemas/create-event.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCreateEvent } from "@/hooks/use-create-event";

import { EventDetailsForm } from "./_form-sections/event-details-form";
import { EventLocationForm } from "./_form-sections/event-location-form";
import { EventCategoryForm } from "./_form-sections/event-category-form";
import { EventTicketForm } from "./_form-sections/event-ticket-form";
import { EventDescriptionForm } from "./_form-sections/event-description-form";
import { Spinner } from "@/components/ui/spinner";
import { AxiosError } from "axios";
import { getCepData } from "@/lib/routes";
import { AddressFromCep, Event, TicketTypeEnum } from "@/types";
import { format, parseISO } from "date-fns";
import { useUpdateEvent } from "@/hooks/use-update-event";

interface CreateEventFormType {
  handleCloseDialog: () => void;
  defaultValue?: Partial<Event>;
  address?: AddressFromCep;
}

export function CreateEventForm({
  defaultValue,
  address
}: CreateEventFormType) {
  const defaultTicketTypes =
    defaultValue?.ticketTypes &&
    defaultValue.ticketTypes.map((ticket) => {
      return {
        ...ticket,
        price: Number(ticket.price) ?? 0
      };
    });

  const { categories, isError: isCategoriesError } = useCategories();
  const {
    mutate: createEvent,
    error: createEventError,
    isError: isCreatEventError,
    isPending: isCreatEventLoading,
    isSuccess: isCreatEventSuccess
  } = useCreateEvent();

  const {
    mutate: updateEvent,
    error: updateEventError,
    isError: isUpdateEventError,
    isPending: isUpdateEventLoading,
    isSuccess: isUpdateEventSuccess
  } = useUpdateEvent();

  const form = useForm<CreateSchemaType>({
    resolver: zodResolver(createEventSchema),
    defaultValues: {
      ...defaultValue,
      hour: defaultValue?.date ? format(defaultValue.date, "HH:mm") : undefined,
      date: defaultValue?.date ? parseISO(defaultValue.date) : new Date(),
      city: address?.localidade,
      neighborhood: address?.bairro,
      street: address?.logradouro,
      ticketTypes: defaultTicketTypes || [
        {
          name: TicketTypeEnum.INTEIRA,
          price: 0,
          quantity: 0
        },
        {
          name: TicketTypeEnum.MEIA,
          price: 0,
          quantity: 0
        },
        {
          name: TicketTypeEnum.CASADINHA,
          price: 0,
          quantity: 0
        }
      ]
    }
  });

  const { handleSubmit } = form;
  const isEditing = Boolean(defaultValue?.id);

  const isValidCep = async (rawCep: string) => {
    const cep = await getCepData(rawCep);

    if (cep && cep.erro && cep.erro === "true") {
      toast("CEP inválido", {
        autoClose: 1500,
        theme: "dark",
        type: "error"
      });
      return false;
    }

    return true;
  };

  const handleOnCreateEvent = async (data: CreateSchemaType) => {
    const {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      city,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      neighborhood,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      street,
      date,
      hour,
      cep,
      ticketTypes,
      ...rest
    } = data;

    const eventDate = joinDateAndHour(date, hour).toISOString();
    const isCepValid = await isValidCep(cep);

    if (!isCepValid) return;

    const payload = {
      date: eventDate,
      cep,
      ticketTypes: ticketTypes.filter((t) => t.quantity !== 0),
      ...rest
    };

    if (isEditing && defaultValue && defaultValue.id) {
      updateEvent({ id: defaultValue.id, body: payload });
    } else {
      createEvent(payload);
    }
  };

  useEffect(() => {
    if (isCategoriesError) {
      toast("Não foi possível obter as categorias.", {
        autoClose: 1500,
        theme: "dark",
        type: "error"
      });
    }
  }, [isCategoriesError]);

  useEffect(() => {
    if (isCreatEventSuccess || isUpdateEventSuccess) {
      toast(
        isEditing
          ? "Evento atualizado com sucesso!"
          : "Evento criado com sucesso!",
        { type: "success", autoClose: 1500 }
      );

      window.location.href = "/dashboard/events";
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCreatEventSuccess, isUpdateEventSuccess]);

  useEffect(() => {
    const errorType: Record<number, string> = {
      400: "Dados inválidos!",
      401: "Você não tem permissão para criar um evento",
      403: "Você não tem permissão para criar um evento",
      404: "Entity not found",
      500: "Erro interno do servidor"
    };

    const error =
      (isCreatEventError && createEventError) ||
      (isUpdateEventError && updateEventError);

    if (error) {
      toast(
        errorType[(error as AxiosError).status as number] ||
          "Erro desconhecido",
        {
          type: "error",
          theme: "dark"
        }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCreatEventError]);

  return (
    <form onSubmit={handleSubmit(handleOnCreateEvent)}>
      <EventDetailsForm form={form} />

      <Separator className="my-[30px]" />

      <EventDescriptionForm form={form} />

      <Separator className="my-[30px]" />

      <EventLocationForm form={form} />

      <Separator className="my-[30px]" />

      <EventCategoryForm form={form} categories={categories} />

      <Separator className="my-[30px]" />

      <EventTicketForm form={form} isEditing={isEditing} />

      <DialogFooter className="flex flex-wrap items-center gap-4 pt-12">
        <DialogClose asChild>
          <Button
            className="border-secondary w-full font-semibold sm:w-auto"
            variant="outline"
            type="button"
            disabled={isCreatEventLoading}
          >
            Cancelar
          </Button>
        </DialogClose>

        <Button
          type="submit"
          className="flex w-full items-center gap-3 font-semibold sm:w-auto"
          disabled={isCreatEventLoading || isUpdateEventLoading}
        >
          {isEditing ? "Salvar alterações" : "Publicar Evento"}
          {(isCreatEventLoading || isUpdateEventLoading) && (
            <Spinner className="text-white" />
          )}
        </Button>
      </DialogFooter>
    </form>
  );
}
