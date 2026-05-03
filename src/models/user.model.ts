// models/user.model.ts

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: "guest" | "host" | "admin";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}