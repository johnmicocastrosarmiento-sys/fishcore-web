export type UserRole = 'admin' | 'user';

export interface User {
  id: string | number;
  name: string;
  email: string;
  role: UserRole;
}

export interface ApiUser extends User {
  password: string;
  status: 'active' | 'inactive';
}

export interface LoginCredentials {
  email: string;
  password: string;
}