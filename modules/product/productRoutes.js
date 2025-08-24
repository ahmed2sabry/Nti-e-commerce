import express, { Router } from "express";
import {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} from "./productController.js";
import { authMiddleware, adminMiddleware } from "../../middleware/auth.js";

const productRouter = Router();

// Public
productRouter.get("/product", getProducts);
productRouter.get("/product/:id", getProduct);

// Admin only
productRouter.post("/product", authMiddleware, adminMiddleware, createProduct);
productRouter.put(
  "/product/:id",
  authMiddleware,
  adminMiddleware,
  updateProduct
);
productRouter.delete(
  "/product/:id",
  authMiddleware,
  adminMiddleware,
  deleteProduct
);

export default productRouter;
