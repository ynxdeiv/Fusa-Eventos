export enum UserRole {
  ADMIN = "ADMIN",
  EVENT_OWNER = "EVENT_OWNER"
}

export interface User {
  id: string;
  name: string;
  image: string;
  email: string;
  role: UserRole;
  createdAt: string;
  eventsCreated: number;
  age: number;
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

export interface UpdateUser {
  id: string;
  name: string;
  image: string;
  age: number;
}
