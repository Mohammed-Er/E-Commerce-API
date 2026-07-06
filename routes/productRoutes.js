import express from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleWare from "../middleware/adminMiddleWare.js";
const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id",  getProductById);
router.post("/", authMiddleware, adminMiddleWare, createProduct);
router.patch("/:id", authMiddleware, adminMiddleWare, updateProduct);
router.delete("/:id", authMiddleware, adminMiddleWare, deleteProduct);

export default router;
