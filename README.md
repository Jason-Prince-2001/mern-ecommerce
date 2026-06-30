# 🛒 MERN E-Commerce Platform

A Full Stack E-Commerce Website built using **MongoDB, Express.js, React.js, Node.js**.

This project provides a complete online shopping experience with user authentication, product management, shopping cart, wishlist, order management, payment simulation, and an admin dashboard.

---

# 📌 Features

| Feature | Status |
|---------|--------|
| User Registration & Login (JWT) | ✅ |
| Password Encryption (bcrypt) | ✅ |
| Role-Based Authentication | ✅ |
| Product CRUD | ✅ |
| Product Search | ✅ |
| Product Filter | ✅ |
| Product Details | ✅ |
| Shopping Cart | ✅ |
| Wishlist | ✅ |
| Checkout | ✅ |
| Cash on Delivery | ✅ |
| Demo Card Payment | ✅ |
| Demo UPI Payment | ✅ |
| OTP Verification (Demo) | ✅ |
| Payment Success / Failed | ✅ |
| Payment History | ✅ |
| My Orders | ✅ |
| Admin Dashboard | ✅ |
| Admin Product Management | ✅ |
| Admin Order Management | ✅ |
| Admin User Management | ✅ |
| Analytics Dashboard | ✅ |
| MongoDB Database | ✅ |
| REST APIs | ✅ |

---

# 💻 Tech Stack

## Frontend

- React.js
- Redux Toolkit
- React Router DOM
- Tailwind CSS
- Axios
- Vite

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Nodemailer

---

# 📂 Project Structure

```
backend/
│
├── config
├── controllers
├── middleware
├── models
├── routes
├── utils
├── server.js
└── package.json


frontend/
│
├── src
│   ├── api
│   ├── assets
│   ├── components
│   ├── pages
│   ├── redux
│   └── App.jsx
│
├── public
└── package.json
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/Jason-Prince-2001/mern-ecommerce.git

cd mern-ecommerce
```

---

## Backend

```bash
cd backend

npm install

npm run dev
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# ⚙ Environment Variables

## backend/.env

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## frontend/.env

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 💳 Payment Flow

```
Checkout

↓

Select Payment Method

↓

Card / UPI / COD

↓

OTP Verification (Demo)

↓

Payment Success

↓

Save Payment History

↓

Update Order Status

↓

Payment History
```

---

# 👤 User Features

- User Registration
- User Login
- Browse Products
- Search Products
- Filter Products
- Product Details
- Add to Cart
- Wishlist
- Checkout
- Payment
- My Orders
- Payment History

---

# 👨‍💼 Admin Features

- Dashboard
- Product Management
- Add Product
- Edit Product
- Delete Product
- Orders Management
- Users Management
- Analytics
- Payment Management

---

# 📡 API Endpoints

## Authentication

```
POST    /api/auth/register
POST    /api/auth/login
```

---

## Products

```
GET     /api/products
GET     /api/products/:id
POST    /api/products
PUT     /api/products/:id
DELETE  /api/products/:id
```

---

## Cart

```
GET     /api/cart
POST    /api/cart
PUT     /api/cart/:id
DELETE  /api/cart/:id
```

---

## Wishlist

```
GET     /api/wishlist
POST    /api/wishlist
DELETE  /api/wishlist/:id
```

---

## Orders

```
POST    /api/orders
GET     /api/orders
GET     /api/orders/my
PUT     /api/orders/:id
```

---

## Payments

```
POST    /api/payments
GET     /api/payments
GET     /api/payments/my
```

---

# 📊 Database Collections

- Users
- Products
- Orders
- Payments
- Reviews
- Wishlist
- Cart

---

# 🌐 Deployment

Frontend : Vercel (Coming Soon)

Backend : Render (Coming Soon)

Database : MongoDB Atlas

---

# 📸 Screenshots

Home Page

Products Page

Cart Page

Checkout Page

Payment Page

Wishlist

Orders

Admin Dashboard

(Add screenshots after deployment)

---

# 👨‍💻 Author

**Jason Prince I**

GitHub:
https://github.com/Jason-Prince-2001

---

# ⭐ Future Improvements

- Razorpay Integration
- Invoice Download (PDF)
- Payment Receipt Email
- Order Tracking
- Coupon System
- Product Recommendation
- AI Chatbot
- Stripe Payment
- Live Deployment

---

## ⭐ If you like this project, don't forget to Star the repository.
