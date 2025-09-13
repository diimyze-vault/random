import type { AuthContextType } from "@/types";
import { createContext } from "react";

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  isLoading: false,
  loginWithEmailAndPassword: async () => {},
  logout: () => {},
  user: null,
});
