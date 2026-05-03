import { Request, Response } from "express";
import { users } from "../data/users";
import { User } from "../models/user.model";

// GET /users
export const getAllUsers = (req: Request, res: Response): void => {
  res.status(200).json(users);
};

// GET /users/:id
export const getUserById = (req: Request, res: Response): void => {
  const { id } = req.params;

  const user = users.find(u => u.id === id);

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json(user);
};

// POST /users
export const createUser = (req: Request, res: Response): void => {
  const newUser: User = {
    id: (users.length + 1).toString(),
    ...req.body,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  users.push(newUser);

  res.status(201).json(newUser);
};

// PUT /users/:id
export const updateUser = (req: Request, res: Response): void => {
  const { id } = req.params;

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  users[index] = {
    ...users[index],
    ...req.body,
    updatedAt: new Date()
  };

  res.json(users[index]);
};

// DELETE /users/:id
export const deleteUser = (req: Request, res: Response): void => {
  const { id } = req.params;

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  const deletedUser = users.splice(index, 1);

  res.json({
    message: "User deleted successfully",
    user: deletedUser[0]
  });
};

// POST /users
export const createUser = (req: Request, res: Response): void => {
  const { firstName, lastName, email, password, role } = req.body;

  // 🔴 Validate required fields
  if (!firstName || !lastName || !email || !password || !role) {
    res.status(400).json({
      message: "Missing required fields"
    });
    return;
  }

  const newUser: User = {
    id: (users.length + 1).toString(),
    firstName,
    lastName,
    email,
    password,
    role,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
     };

  users.push(newUser);

  res.status(201).json(newUser);
};