import { TicketTypeEnum } from "./enums";

export interface AttractionsType {
  name: string;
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
export interface TicketType {
  id: string;
  name: TicketTypeEnum;
  price: number;
  quantity: number;
  sold: number;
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
  ticketTypes: TicketType[];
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
  timeframe: "upcoming" | "past" | undefined;
}>;

export interface EventResponse {
  data: Event[];
  meta: {
    totalEvents: number;
    eventsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}
export interface CreatorStats {
  eventsCreated: number;
  nextEvent: {
    id: string;
    name: string;
    date: string;
  };
  ticketsSold: number;
  earningsReceived: number;
}

export interface PlatformStatisticsType {
  advertisersRegistered: number;
  earningsReceived: number;
  eventsCreated: number;
  ticketsSold: number;
}

export interface PlatformStatisticsResponse {
  data: PlatformStatisticsType;
}

export interface TicketError {
  ticketTypeId: string;
  ticketTypeName?: string;
  eventName?: string;
  requestedQuantity: number;
  availableTickets: number;
  totalTickets: number;
  errorType: "SOLD_OUT" | "NOT_FOUND" | string;
}

export interface OrderErrorResponse {
  statusCode: number;
  message: string;
  errors: TicketError[];
}
