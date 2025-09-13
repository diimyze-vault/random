import { AuthContext } from "@/contexts/authContext";
import { getUserByEmailAndPassword } from "@/services/userService";
import type { User } from "@/types";
import { useCallback, useState, type ReactNode } from "react";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  const loginWithEmailAndPassword = useCallback(
    async (email: string, password: string) => {
      console.log("INSIDE LOGIN");
      setIsLoading(true);

      try {
        const user = await getUserByEmailAndPassword(email, password);
        setUser(user);
        setIsAuthenticated(true);
      } catch {
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
  }, []);

  return (
    <AuthContext
      value={{
        isAuthenticated,
        isLoading,
        loginWithEmailAndPassword,
        logout,
        user,
      }}
    >
      {children}
    </AuthContext>
  );
};
