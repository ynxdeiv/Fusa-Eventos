import { AxiosResponse } from "axios";
import { api } from "./axios";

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
