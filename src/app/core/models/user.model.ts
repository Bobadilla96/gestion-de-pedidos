export type UserRole = 'admin' | 'vendedor';

export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export type PublicUser = Omit<User, 'password'>;

export interface AuthResponse {
  user: PublicUser;
  token: string;
}
