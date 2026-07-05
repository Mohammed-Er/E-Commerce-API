import express from "express";
import {
  getCart,
  updateCart,
  getAllCarts,
} from "../controllers/cartController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getCart);
router.get("/all", getAllCarts);
router.patch("/", authMiddleware, updateCart);

export default router;
