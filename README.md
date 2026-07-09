# 🛒 E-Commerce REST API

A secure RESTful E-Commerce backend built with **Node.js**, **Express.js**, and **MongoDB**. The project implements authentication, role-based authorization, product management, and shopping cart functionality following a clean MVC architecture.

---

## 🚀 Features

### Authentication
- User registration
- User login
- JWT authentication
- Password hashing using bcrypt

### Authorization
- Role-Based Access Control (RBAC)
- Admin-only product management routes
- Protected user routes

### Product Management
- Get all products
- Get a single product
- Create products (Admin)
- Update products (Admin)
- Delete products (Admin)

### Shopping Cart
- Create cart automatically
- View cart
- Add products to cart
- Update product quantity
- Remove products from cart
- View individual cart item

### Other
- Centralized error handling
- Environment variables
- CORS enabled
- MVC Architecture

---

# 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- CORS

---

# 📂 Project Structure

```
back_end/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── cartController.js
│   └── productController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── adminMiddleWare.js
│   └── errorHandler.js
│
├── models/
│   ├── User.js
│   ├── Product.js
│   └── Cart.js
│
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   └── cartRoutes.js
│
├── utils/
│   └── generateToken.js
│
├── app.js
├── index.js
├── package.json
└── README.md
```

---

# 📌 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

---

## Products

| Method | Endpoint | Access |
|---------|----------|--------|
| GET | `/api/products` | Public |
| GET | `/api/products/:id` | Public |
| POST | `/api/products` | Admin |
| PATCH | `/api/products/:id` | Admin |
| DELETE | `/api/products/:id` | Admin |

---

## Cart

| Method | Endpoint |
|---------|----------|
| GET | `/api/carts` |
| POST | `/api/carts` |
| PATCH | `/api/carts/:productId` |
| DELETE | `/api/carts/:productId` |
| GET | `/api/carts/:productId` |

---

# 🔐 Authentication

Protected routes require a JWT.

```
Authorization: Bearer YOUR_TOKEN
```

---

# ⚙ Installation

```bash
git clone https://github.com/Mohammed-Er/E-Commerce-API.git
cd back_end
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

Run the server

```bash
npm run dev
```

or

```bash
npm start
```

---

# 📈 Future Improvements

- Order System
- Product Search
- Filtering
- Sorting
- Pagination
- Wishlist
- Product Reviews
- Checkout
- Stripe Integration
- React Frontend

---