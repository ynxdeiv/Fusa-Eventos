import { useContext } from "react";
import { AuthContext } from "@/contexts/auth-context";

export function useAuth() {
  const { isAuthenticated, user } = useContext(AuthContext);

  return {
    isAuthenticated,
    user
  };
}
