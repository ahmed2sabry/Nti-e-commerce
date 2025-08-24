import express, { Router } from "express";
import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  loginUser,
  verifyAccount,
} from "./userController.js";
import { authMiddleware, adminMiddleware } from "../../middleware/auth.js";
import { checkEmail } from "../../middleware/checkEmail.js";
export const userRouter = Router();

userRouter.post("/user/register", checkEmail, createUser);
userRouter.post("/user/login", loginUser);

userRouter.get("/users", authMiddleware, adminMiddleware, getUsers);

userRouter.get("/user/:id", authMiddleware, getUser);

// Update user
userRouter.put("/user/:id", authMiddleware, updateUser);

userRouter.delete("/user/:id", authMiddleware, adminMiddleware, deleteUser);

userRouter.get("/user/verify/:email", verifyAccount);

export default userRouter;
