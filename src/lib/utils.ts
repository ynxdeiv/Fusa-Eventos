import { clsx, type ClassValue } from "clsx";
import { isAfter, parse } from "date-fns";
import { twMerge } from "tailwind-merge";
import Cookies from "js-cookie";

export enum TicketTypeEnum {
  CASADINHA = "CASADINHA",
  INTEIRA = "INTEIRA",
  MEIA = "MEIA"
}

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
