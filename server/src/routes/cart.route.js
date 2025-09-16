import express from "express";
import { addToCart, getMyCart } from "../controllers/cart.controller.js";

const cartRouter = express.Router();

cartRouter.post("/add", addToCart);
cartRouter.post("/get",getMyCart)

export default cartRouter;
