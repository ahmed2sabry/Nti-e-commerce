import { productModel } from "../../db/models/productModel.js";

// Create Product (Admin only)
export const createProduct = async (req, res) => {
  const product = new productModel(req.body);
  await product.save();
  res.status(201).json(product);
};

// Get All Products
export const getProducts = async (req, res) => {
  const products = await productModel.find();
  res.json(products);
};

// Get Product by ID
export const getProduct = async (req, res) => {
  const product = await productModel.findById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
};

// Update Product (Admin)
export const updateProduct = async (req, res) => {
  const product = await productModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(product);
};

// Delete Product (Admin)
export const deleteProduct = async (req, res) => {
  await productModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};
