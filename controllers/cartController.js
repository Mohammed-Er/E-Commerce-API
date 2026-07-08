import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "products.product",
    );
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }
    res.status(200).json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
};

export const addToCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        products: [],
      });
    }
    const product = await Product.findById(req.body.productId);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "product not found" });
    }
    const existingItem = cart.products.find(
      (item) => item.product.toString() === product._id.toString(),
    );
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        return res.status(400).json({
          success: false,
          message: "Not enough stock",
        });
      }
      existingItem.quantity++;
    } else {
      cart.products.push({ product: product._id, quantity: 1 });
    }
    await cart.save();
    await cart.populate("products.product");
    res.status(201).json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
};

export const updateCart = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }
    const product = await Product.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    if (quantity < 1 || quantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: "Invalid quantity",
      });
    }
    const existingItem = cart.products.find(
      (item) => item.product.toString() === product._id.toString(),
    );
    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart",
      });
    }
    existingItem.quantity = quantity;
    await cart.save();
    await cart.populate("products.product");
    res.status(200).json({ success: true, data: cart });
  } catch (err) {
    next(err);
  }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }
    cart.products = cart.products.filter(
      (item) => item.product.toString() !== productId,
    );
    const product = await Product.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    await cart.save();
    res.status(200).json({ success: true });
  } catch (err) {
    next(err);
  }
};

export const getCartItem = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user.id }).populate(
      "products.product",
    );
    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }
    const product = cart.products.find(
      (item) => item.product._id.toString() === productId,
    );
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found in cart" });
    }
    res.status(200).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};
