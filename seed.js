import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import connectDB from "./config/db.js";

import User from "./models/User.js";
import Product from "./models/Product.js";
import Cart from "./models/Cart.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect Database
    await connectDB();

    console.log("MongoDB Connected");

    // Delete old data
    await User.deleteMany();
    await Product.deleteMany();
    await Cart.deleteMany();

    console.log("Old data deleted");

    // Hash password
    const hashedPassword = await bcrypt.hash("123456", 10);

    // Create users
    const admin = await User.create({
      username: "admin",
      email: "admin@test.com",
      password: hashedPassword,
      role: "admin",
    });

    const user = await User.create({
      username: "mohammed",
      email: "user@test.com",
      password: hashedPassword,
      role: "user",
    });

    console.log("Users created");

    // Create products
    const products = await Product.insertMany([
      {
        name: "Gaming Mouse",
        description: "RGB Gaming Mouse",
        price: 800,
        category: "Electronics",
        image: "mouse.jpg",
        stock: 20,
      },
      {
        name: "Mechanical Keyboard",
        description: "Blue Switch Keyboard",
        price: 1500,
        category: "Electronics",
        image: "keyboard.jpg",
        stock: 12,
      },
      {
        name: "Node.js Book",
        description: "Learn Backend Development",
        price: 300,
        category: "Books",
        image: "nodebook.jpg",
        stock: 35,
      },
      {
        name: "Hoodie",
        description: "Black Cotton Hoodie",
        price: 700,
        category: "Clothing",
        image: "hoodie.jpg",
        stock: 18,
      },
      {
        name: "Desk Lamp",
        description: "LED Lamp",
        price: 450,
        category: "Home",
        image: "lamp.jpg",
        stock: 15,
      },
    ]);

    console.log("Products created");

    // Create cart for the user
    await Cart.create({
      user: user._id,
      products: [
        {
          product: products[0]._id,
          quantity: 2,
        },
        {
          product: products[2]._id,
          quantity: 1,
        },
      ],
    });

    console.log("Cart created");

    console.log("\n========== SEEDED SUCCESSFULLY ==========\n");

    console.log("Admin");
    console.log("Email: admin@test.com");
    console.log("Password: 123456\n");

    console.log("User");
    console.log("Email: user@test.com");
    console.log("Password: 123456\n");

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDatabase();