const protect = require("../middleware/protect");
const admin = require("../middleware/admin");
const {
  createPayment,
  getPayments,
  getMyPayments,
} = require("../controllers/paymentController");



const express = require("express");

const router = express.Router();

// User
router.get("/my", protect, getMyPayments);

// Admin
router.get("/", protect, admin, getPayments);

// Create Payment
router.post("/", protect, createPayment);




module.exports = router;