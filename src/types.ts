import { AUTH_MODES, AUTH_METHODS } from "./constants";

export type AuthMode = (typeof AUTH_MODES)[keyof typeof AUTH_MODES];
export type AuthMethod = (typeof AUTH_METHODS)[keyof typeof AUTH_METHODS];

export type User = {
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  role: string;
  accessToken: string;
};

export type AuthContextType = {
  isAuthenticated: boolean;
  isLoading: boolean;
  loginWithEmailAndPassword: (email: string, password: string) => Promise<void>;
  logout: () => void;
  user: User | null;
};
