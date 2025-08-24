import { cartModel } from "../../db/models/cartModel.js";

// Get Cart
export const getCart = async (req, res) => {
  const cart = await cartModel
    .findOne({ user: req.decoded._id })
    .populate("items.product");
  res.json(cart || { user: req.decoded._id, items: [] });
};

// Add to Cart
export const addToCart = async (req, res) => {
  console.log(req.body);
  const { productId, quantity } = req.body;
  let cart = await cartModel.findOne({ user: req.decoded._id });

  if (!cart) {
    const result = await cartModel.collection.insertOne({
      user: req.decoded._id,
      items: [{ product: productId, quantity }],
    });
    return res.json(result.ops[0]);
  }

  const items = [...cart.items];
  const index = items.findIndex((i) => i.product.toString() === productId);

  if (index > -1) items[index].quantity += quantity;
  else items.push({ product: productId, quantity });

  await cartModel.updateOne({ _id: cart._id }, { user: cart.user, items });

  const updatedCart = await cartModel
    .findOne({ user: req.decoded._id })
    .populate("items.product");
  res.json(updatedCart);
};

// Update Item Quantity
export const updateCartItem = async (req, res) => {
  const { productId, quantity } = req.body;
  const cart = await cartModel.findOne({ user: req.decoded._id });
  if (!cart) return res.status(404).json({ error: "Cart not found" });

  const items = cart.items.map((i) =>
    i.product.toString() === productId ? { product: i.product, quantity } : i
  );

  await cartModel.updateOne({ _id: cart._id }, { user: cart.user, items });

  const updatedCart = await cartModel
    .findOne({ user: req.decoded._id })
    .populate("items.product");
  res.json(updatedCart);
};

// Remove Item
export const removeFromCart = async (req, res) => {
  const { productId } = req.body;
  console.log(productId);
  const cart = await cartModel.findOne({ user: req.decoded._id });
  if (!cart) return res.status(404).json({ error: "Cart not found" });

  const items = cart.items.filter((i) => i.product.toString() !== productId);

  await cartModel.updateOne({ _id: cart._id }, { user: cart.user, items });

  const updatedCart = await cartModel
    .findOne({ user: req.decoded._id })
    .populate("items.product");
  res.json(updatedCart);
};

// Clear Cart
export const clearCart = async (req, res) => {
  const cart = await cartModel.findOne({ user: req.decoded._id });
  if (!cart) return res.status(404).json({ error: "Cart not found" });

  await cartModel.updateOne({ _id: cart._id }, { user: cart.user, items: [] });
  res.json({ message: "Cart cleared" });
};
