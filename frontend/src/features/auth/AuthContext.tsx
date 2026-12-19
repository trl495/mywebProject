// AuthContext.tsx

import { createContext } from "react";

// Define the shape of the auth context
export interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  login1: (username: string, password: string) => Promise<void>;
  login2: (username: string, password: string) => Promise<void>;
  login3: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
