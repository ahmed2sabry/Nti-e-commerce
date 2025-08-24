import jwt from "jsonwebtoken";
import { userModel } from "../db/models/userModel.js";

export const authMiddleware = async (req, res, next) => {
  jwt.verify(req.headers.token, "sabry", (err, decoded) => {
    if (err) return res.json({ message: "invalid token", err });
    req.decoded = decoded;
    console.log("Decoded user:", decoded);
    next();
  });
};

export const adminMiddleware = (req, res, next) => {
  if (req.decoded.role !== "admin") {
    return res.status(403).json({ error: "Admin access only" });
  }
  next();
};
