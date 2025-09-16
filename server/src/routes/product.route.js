import express from "express";
import { addProduct, getProducts } from "../controllers/product.controller.js";
import { multi } from "../middlewares/upload.js";

const productRouter = express.Router();

productRouter.post("/add", multi, addProduct);
productRouter.get("/get", getProducts);

export default productRouter;
