import express, { Router } from "express";
import {
  createOrder,
  getOrders,
  getUserOrders,
  updateOrder,
  deleteOrder,
} from "./orderController.js";
import { authMiddleware, adminMiddleware } from "../../middleware/auth.js";

const orderRouter = Router();

// User
orderRouter.post("/order", authMiddleware, createOrder);
orderRouter.get("/order", authMiddleware, getUserOrders);

// Admin
orderRouter.get("/orders", authMiddleware, adminMiddleware, getOrders);
orderRouter.put("/orders/:id", authMiddleware, adminMiddleware, updateOrder);
orderRouter.delete("/orders/:id", authMiddleware, adminMiddleware, deleteOrder);

export default orderRouter;
