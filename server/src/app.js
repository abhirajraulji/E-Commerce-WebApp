import express from "express";
import morgan from "morgan";
import cors from "cors";
import connection from "./utils/db.js";
import categoryRouter from "./routes/category.route.js";
import productRouter from "./routes/product.route.js";
import authRouter from "./routes/auth.route.js";
import fs from "fs";
import cartRouter from "./routes/cart.route.js";

export const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/category", categoryRouter);
app.use("/api/product", productRouter);
app.use("/api/auth", authRouter);
app.use("/api/cart", cartRouter);

app.get("/image/:id", (req, res) => {
  const { id } = req.params;
  const imageBuffer = fs.readFileSync(`./public/uploads/${id}`);
  res.writeHead(200, {
    "Content-Type": "image/jpeg",
    "Content-Length": imageBuffer.length,
  });
  res.end(imageBuffer);
});
