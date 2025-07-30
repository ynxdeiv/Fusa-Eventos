import { TicketTypeEnum } from "@/lib/utils";
import { CreateSchemaType } from "@/schemas/create-event.schema";
import { UseFormReturn } from "react-hook-form";

export enum UserRole {
  ADMIN = "ADMIN",
  EVENT_OWNER = "EVENT_OWNER"
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface CreateEventBody {
  name: string;
  date: string;
  image: string;
  description: string;
  cep: string;
  addressNumber: number;
  category: string;
  attractions: AttractionsType[];
  ticketType: string;
  ticketNumber: number;
  ticketPrice: number;
}

export interface AttractionsType {
  name: string;
}

export interface CreateEventFormHandlerType {
  form: UseFormReturn<CreateSchemaType>;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  image: string;
  description: string;
  cep: string;
  addressNumber: number;
  complement?: string;
  category: string;
  attractions: AttractionsType[];
  ticketType: string;
  ticketNumber: number;
  ticketPrice: number;
  userId: string;
  User: {
    name: string;
    email: string;
    image: string;
  };
  active: boolean;
}

export interface EventResponse {
  data: Event[];
  meta: {
    totalEvents: number;
    eventsPerPage: number;
    totalPages: number;
    curretPage: number;
  };
}

export interface CreateUserData {
  name: string;
  email: string;
  age: number;
  image: string;
}

export interface UserData extends CreateUserData {
  id: string;
  role: UserRole;
}

export type GetEventParams = Partial<{
  id: string;
  name: string;
  date: string;
  category: string;
  ticketType: TicketTypeEnum;
  userId: string;
  active: boolean;
  page: number;
  limit: number;
}>;

export type AddressFromCep = {
  cep: string;
  logradouro: string;
  complemento: string;
  unidade: string;
  bairro: string;
  localidade: string;
  uf: string;
  estado: string;
  regiao: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
};
