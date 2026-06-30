const Payment = require("../models/Payment");
const Order = require("../models/Order");

// ==========================
// CREATE PAYMENT
// ==========================
const createPayment = async (req, res) => {
  try {
    console.log("===== CREATE PAYMENT =====");
    console.log(req.body);

    const {
      user,
      order,
      amount,
      paymentMethod,
      paymentStatus,
    } = req.body;

    const transactionId = "TXN" + Date.now();

    const payment = await Payment.create({
      user,
      order,
      amount,
      paymentMethod,
      paymentStatus,
      transactionId,
    });

    // Update Order Status
    if (paymentStatus === "Paid") {
      await Order.findByIdAndUpdate(order, {
        status: "Paid",
      });
    } else {
      await Order.findByIdAndUpdate(order, {
        status: "Pending",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Payment Saved Successfully",
      payment,
    });

  } catch (error) {
    console.error("CREATE PAYMENT ERROR:");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// GET ALL PAYMENTS
// ==========================
const getPayments = async (req, res) => {
  try {

    const payments = await Payment.find()
      .populate("user")
      .populate("order")
      .sort({ createdAt: -1 });

    return res.status(200).json(payments);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// USER PAYMENT HISTORY
// ==========================
const getMyPayments = async (req, res) => {
  try {

    const payments = await Payment.find({
      user: req.user._id,
    })
      .populate("order")
      .sort({ createdAt: -1 });

    res.status(200).json(payments);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createPayment,
  getPayments,
  getMyPayments,
};