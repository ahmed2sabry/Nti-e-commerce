import express from "express";

import { dbConnection } from "./db/db.connection.js";
import userRouter from "./modules/user/userRoutes.js";
import orderRouter from "./modules/order/orderRoutes.js";
import productRouter from "./modules/product/productRoutes.js";
import cartRouter from "./modules/cart/cartRoutes.js";

// dbConnection;

const app = express();
app.use(express.json());
app.use(userRouter);
app.use(orderRouter);
app.use(productRouter);
app.use(cartRouter);

dbConnection
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is running and DB connected");
    });
  })
  .catch((err) => {
    console.log("DB connection failed:", err);
  });
