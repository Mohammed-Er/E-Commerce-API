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
    const products = [
      // Electronics
      {
        name: "Gaming Mouse",
        description: "RGB Gaming Mouse with 16000 DPI",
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
        name: "Gaming Monitor",
        description: "27 inch 165Hz IPS Monitor",
        price: 7200,
        category: "Electronics",
        image: "monitor.jpg",
        stock: 7,
      },
      {
        name: "Wireless Earbuds",
        description: "Noise Cancelling Earbuds",
        price: 2300,
        category: "Electronics",
        image: "earbuds.jpg",
        stock: 30,
      },
      {
        name: "Laptop Stand",
        description: "Adjustable Aluminum Laptop Stand",
        price: 650,
        category: "Electronics",
        image: "stand.jpg",
        stock: 25,
      },

      // Books
      {
        name: "Node.js Book",
        description: "Learn Backend Development",
        price: 300,
        category: "Books",
        image: "nodebook.jpg",
        stock: 35,
      },
      {
        name: "Clean Code",
        description: "Programming Best Practices",
        price: 450,
        category: "Books",
        image: "cleancode.jpg",
        stock: 18,
      },
      {
        name: "Python Crash Course",
        description: "Beginner Python Programming",
        price: 400,
        category: "Books",
        image: "python.jpg",
        stock: 22,
      },
      {
        name: "Algorithms Handbook",
        description: "Data Structures and Algorithms",
        price: 550,
        category: "Books",
        image: "algo.jpg",
        stock: 14,
      },
      {
        name: "MongoDB Guide",
        description: "Master MongoDB",
        price: 380,
        category: "Books",
        image: "mongo.jpg",
        stock: 20,
      },

      // Clothing
      {
        name: "Black Hoodie",
        description: "Cotton Hoodie",
        price: 700,
        category: "Clothing",
        image: "hoodie.jpg",
        stock: 18,
      },
      {
        name: "Blue Jeans",
        description: "Slim Fit Jeans",
        price: 900,
        category: "Clothing",
        image: "jeans.jpg",
        stock: 16,
      },
      {
        name: "White T-Shirt",
        description: "100% Cotton",
        price: 350,
        category: "Clothing",
        image: "shirt.jpg",
        stock: 40,
      },
      {
        name: "Running Shoes",
        description: "Lightweight Running Shoes",
        price: 2500,
        category: "Clothing",
        image: "shoes.jpg",
        stock: 13,
      },
      {
        name: "Winter Jacket",
        description: "Water Resistant Jacket",
        price: 3200,
        category: "Clothing",
        image: "jacket.jpg",
        stock: 10,
      },

      // Home
      {
        name: "Desk Lamp",
        description: "LED Desk Lamp",
        price: 450,
        category: "Home",
        image: "lamp.jpg",
        stock: 15,
      },
      {
        name: "Office Chair",
        description: "Ergonomic Mesh Chair",
        price: 4500,
        category: "Home",
        image: "chair.jpg",
        stock: 8,
      },
      {
        name: "Coffee Mug",
        description: "Ceramic Coffee Mug",
        price: 120,
        category: "Home",
        image: "mug.jpg",
        stock: 50,
      },
      {
        name: "Wall Clock",
        description: "Minimalist Clock",
        price: 280,
        category: "Home",
        image: "clock.jpg",
        stock: 19,
      },
      {
        name: "Bookshelf",
        description: "Wooden Storage Shelf",
        price: 1800,
        category: "Home",
        image: "bookshelf.jpg",
        stock: 6,
      },
    ];
    const insertedProducts = await Product.insertMany(products);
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
