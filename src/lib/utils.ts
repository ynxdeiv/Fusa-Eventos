import { clsx, type ClassValue } from "clsx";
import { format, isAfter, parse } from "date-fns";
import { twMerge } from "tailwind-merge";
import Cookies from "js-cookie";
import { ptBR } from "date-fns/locale";
import { TicketError, TicketTypeEnum } from "@/types";

export const ticketTypes = Object.values(TicketTypeEnum).map((value) => ({
  value,
  label: value.toLowerCase()
}));

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function handleLogout() {
  Cookies.remove("access_token");
  window.location.href = "/";
  window.location.reload();
}

export function formatDate(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;

  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function joinDateAndHour(date: Date, hour: string) {
  const dateFormatted = formatDate(date);
  const dateTimeString = `${dateFormatted} ${hour}`;
  const fullDate = parse(dateTimeString, "yyyy-MM-dd HH:mm", new Date());

  return fullDate;
}

export function isDateInPast(date: Date, hour: string) {
  return isAfter(new Date(), joinDateAndHour(date, hour));
}

export function getRawCep(cep: string) {
  return cep.replace(/\D/g, "");
}

export function formatCep(cep: string) {
  const numbers = getRawCep(cep);

  if (numbers.length > 5) {
    return `${numbers.substring(0, 5)}-${numbers.substring(5, 8)}`;
  }
  return numbers;
}

export function generatePagination(
  currentPage: number,
  eventsCount: number,
  maxPerPage: number
) {
  const pagination = [];
  const maxVisible = 5;

  pagination.push(1);

  const totalPages = Math.ceil(eventsCount / maxPerPage);

  let start = Math.max(2, currentPage - 2);
  let end = Math.min(totalPages - 1, currentPage + 2);

  if (currentPage < 4) {
    end = Math.min(totalPages - 1, maxVisible);
  }

  if (currentPage > totalPages - 3) {
    start = Math.max(2, totalPages - maxVisible + 1);
  }

  if (start > 2) {
    pagination.push("...");
  }

  for (let i = start; i <= end; i++) {
    pagination.push(i);
  }

  if (end < totalPages - 1) {
    pagination.push("...");
  }

  if (totalPages > 1) {
    pagination.push(totalPages);
  }

  return pagination;
}

export function formatEventDate(date: string) {
  const dayWeek = format(date, "EEEE", { locale: ptBR });
  const dayFormatted = dayWeek.replace("-feira", "");
  const dayCapitalize =
    dayFormatted.charAt(0).toUpperCase() + dayFormatted.slice(1);

  const rest = format(date, "dd 'de' MMM 'às' HH:mm", { locale: ptBR });
  return `${dayCapitalize}, ${rest}`;
}

export function formatCPF(value: string) {
  const cleanValue = value.replace(/\D/g, "");
  return cleanValue
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})/, "$1-$2")
    .replace(/(-\d{2})\d+?$/, "$1");
}

export function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

export function isValidJSON(str: string): boolean {
  try {
    const parsed = JSON.parse(str);
    return typeof parsed === "object" && parsed !== null;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (e) {
    return false;
  }
}

export function formatDateWithPeriod(date: Date): string {
  const dayMonthYear = format(date, "d, MMMM, yyyy", { locale: ptBR });

  const hours = date.getHours();
  const time = format(date, "HH:mm");

  let period = "da Manhã";
  if (hours >= 12 && hours < 18) {
    period = "da Tarde";
  } else if (hours >= 18 || hours < 5) {
    period = "da Noite";
  }

  return `${dayMonthYear} - ${time} ${period}`;
}

export function formatTicketErrors(
  errors: TicketError[],
  isCartCheckout = false
) {
  const SOLD_OUT_MESSAGE = isCartCheckout
    ? "Remova-o do carrinho e tente novamente."
    : "Por favor, recarregue a página e tente novamente.";

  return errors.map((err) => {
    switch (err.errorType) {
      case "SOLD_OUT":
        return `Ops! Parece que o ingresso do Tipo "${err.ticketTypeName ?? "Desconhecido"}" do evento "${err.eventName}" esgotou. ${SOLD_OUT_MESSAGE}`;
      case "NOT_FOUND":
        return "O tipo de ingresso solicitado não foi encontrado ou não está mais disponível.";
      default:
        return "Ocorreu um problema com um dos ingressos selecionados.";
    }
  });
}
