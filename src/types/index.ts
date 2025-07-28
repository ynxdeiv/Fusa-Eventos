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
}

export interface CreateUserData {
  name: string;
  email: string;
  age: number;
  image: string;
}
