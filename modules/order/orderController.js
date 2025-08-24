import { cartModel } from "../../db/models/cartModel.js";
import { orderModel } from "../../db/models/orderModel.js";
export const createOrder = async (req, res) => {
  const cart = await cartModel
    .findOne({ user: req.decoded._id })
    .populate("items.product");
  if (!cart || cart.items.length === 0)
    return res.status(400).json({ error: "Cart is empty" });

  const items = cart.items.map((i) => ({
    product: i.product._id,
    title: i.product.title,
    price: i.product.price,
    quantity: i.quantity,
  }));

  const totalPrice = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  const order = new orderModel({
    user: req.decoded._id,
    items,
    totalPrice,
  });

  await order.save();
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};

// Get All Orders (Admin)
export const getOrders = async (req, res) => {
  const orders = await orderModel.find().populate("user");
  res.json(orders);
};

// Get User Orders
export const getUserOrders = async (req, res) => {
  const orders = await orderModel.find({ user: req.decoded._id });
  res.json(orders);
};

// Update Order Status (Admin)
export const updateOrder = async (req, res) => {
  console.log(req.body);
  const order = await orderModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ message: "Order updated", order });
};

// Delete Order (Admin)
export const deleteOrder = async (req, res) => {
  await orderModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Order deleted" });
};
