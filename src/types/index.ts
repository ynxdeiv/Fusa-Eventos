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
