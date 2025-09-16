import express from "express";
import { addCategory, getCategories } from "../controllers/category.controller.js";

const categoryRouter = express.Router();

categoryRouter.post("/add", addCategory);
categoryRouter.get("/get",getCategories);

export default categoryRouter;
