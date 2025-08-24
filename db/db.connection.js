import mongoose from "mongoose";

export const dbConnection = mongoose
  .connect("mongodb://localhost:27017/e-commerce")
  .then(() => console.log("db Connected"))
  .catch((err) => console.log(err));
