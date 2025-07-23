"use client";

import { LoadingScreen } from "@/components/loading-screen";
import { useProfile } from "@/hooks/use-profile";
import { User } from "@/types";
import { createContext } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  user: User;
}

const initialAuthContext = {
  isAuthenticated: false,
  user: {} as User
};

export const AuthContext = createContext<AuthContextType>(initialAuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data, isPending } = useProfile();

  if (isPending) return <LoadingScreen />;

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(data?.data.id),
        user: data?.data
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
