import express from "express";
import {
  getCart,
  addToCart,
  updateCart,
  removeFromCart,
  getCartItem
} from "../controllers/cartController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getCart);
router.post("/", authMiddleware, addToCart);
router.patch("/:productId", authMiddleware, updateCart);
router.delete("/:productId", authMiddleware, removeFromCart);
router.get("/:productId", authMiddleware, getCartItem);

export default router;
