import axios, { AxiosResponse } from "axios";
import { api } from "./axios";
import { CreateEventBody, Event, CreateUserData } from "@/types";
type LoginResponse = {
  access_token: string;
};

export const getProfileFn = async () => {
  return await api.get("/auth/profile");
};

export const loginFn = async (
  email: string,
  password: string
): Promise<AxiosResponse<LoginResponse>> => {
  return await api.post("/auth/login", {
    email,
    password
  });
};

export const sendPasswordResetEmailFn = async (email: string) => {
  return await api.post("/auth/request-reset", {
    email
  });
};

export const resetPasswordFn = async (newPassword: string, token: string) => {
  return await api.post("/auth/reset-password", {
    token,
    newPassword
  });
};

export const createEventFn = async (body: CreateEventBody) => {
  return await api.post("/events", body);
};

export const getCepData = async (cep: string) => {
  if (cep.length === 8) {
    return await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
  }
};

export const getEventsFn = async (
  userId: string
): Promise<AxiosResponse<Event[]>> => {
  return await api.get(`/events?userId=${userId}`);
};

export const deleteEventFn = async (id: string) => {
  return await api.delete("/events", {
    params: { id }
  });
};

export const createUserFn = (data: CreateUserData) => {
  return api.post("/users", data);
};
