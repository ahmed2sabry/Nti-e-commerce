import express, { Router } from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from "./cartContrller.js";
import { authMiddleware } from "../../middleware/auth.js";

const cartRouter = Router();

cartRouter.get("/cart", authMiddleware, getCart);
cartRouter.post("/cart", authMiddleware, addToCart);
cartRouter.put("/cart", authMiddleware, updateCartItem);
cartRouter.delete("/cart", authMiddleware, removeFromCart);
cartRouter.delete("/cart/clear", authMiddleware, clearCart);

export default cartRouter;
