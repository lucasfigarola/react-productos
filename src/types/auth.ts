export type User = {
  id: number;
  name: string;
  email: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (data: LoginData) => boolean;
  logout: () => void;
};
