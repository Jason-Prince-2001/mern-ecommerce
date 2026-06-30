const express = require("express");
const router = express.Router();

const protect = require("../middleware/protect");
const admin = require("../middleware/admin");

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
  deleteOrder,
} = require("../controllers/orderController");

// ==========================
// CUSTOMER ROUTES
// ==========================

// Place Order
router.post("/place", protect, placeOrder);

// My Orders
router.get("/myorders/:userId", protect, getMyOrders);

// Cancel Order
router.put("/cancel/:id", protect, cancelOrder);

// Delete Order
router.delete("/delete/:id", protect, deleteOrder);

// ==========================
// ADMIN ROUTES
// ==========================

// Get All Orders
router.get("/all", protect, admin, getAllOrders);

// Update Order Status
router.put("/status/:id", protect, admin, updateOrderStatus);

module.exports = router;