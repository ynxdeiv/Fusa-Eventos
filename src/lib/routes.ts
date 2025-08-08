import axios, { AxiosResponse } from "axios";
import { api } from "./axios";
import {
  CreateEventBody,
  CreateUserData,
  GetEventParams,
  EventResponse,
  User,
  PlatformStatisticsResponse,
  CreatorStats,
  PurchaseRequest,
  UpdateUser
} from "@/types";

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

export async function updateEvent(id: string, data: CreateEventBody) {
  return await api.patch("/events", data, {
    params: { id }
  });
}

export const getCepData = async (cep: string) => {
  if (cep.length === 8) {
    const data = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    return data.data;
  }
};

export const getEventsFn = async (
  params?: GetEventParams
): Promise<AxiosResponse<EventResponse>> => {
  const url = new URLSearchParams();

  if (params) {
    Object.entries(params).map((item) => {
      if (String(item[1]).trim() !== "") {
        url.append(item[0], String(item[1]));
      }
    });
  }

  return await api.get(`/events?${url.toString()}`);
};

export const deleteEventFn = async (id: string) => {
  return await api.delete("/events", {
    params: { id }
  });
};

export const createUserFn = async (data: CreateUserData) => {
  return await api.post("/users", data);
};

export const getUserByIdFn = async (id: string) => {
  return await api.get(`/users?id=${id}`);
};

export async function getUser(id: string): Promise<User> {
  const response = await api.get<User[]>("/users", {
    params: { id }
  });

  if (
    !response.data ||
    !Array.isArray(response.data) ||
    response.data.length === 0
  ) {
    throw new Error("Usuário não encontrado");
  }

  return response.data[0];
}

export async function getUsers() {
  return await api.get<User[]>("/users");
}

export async function deleteUserByIdFn(userId: string) {
  return await api.delete(`/users?id=${userId}`);
}

export async function getPlatformStatistics(): Promise<PlatformStatisticsResponse> {
  return await api.get("/events/stats");
}

export const getCreatorStatsFn = async (): Promise<CreatorStats> => {
  const response = await api.get<CreatorStats>("/events/creator-stats");
  return response.data;
};

export async function orderTickets(data: PurchaseRequest) {
  return await api.post("/order", data);
}
export async function updatedUser(data: UpdateUser) {
  const { id, ...rest } = data;
  return await api.patch("/users", rest, {
    params: { id }
  });
}
