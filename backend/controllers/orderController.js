const Order = require("../models/Order");
const Cart = require("../models/Cart");

// PLACE ORDER
const placeOrder = async (req, res) => {
  try {
    console.log("REQ BODY =", req.body);

    const {
      userId,
      paymentMethod,
      customerName,
      customerEmail,
      phone,
      address,
    } = req.body;

    const cart = await Cart.findOne({
      user: userId,
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(404).json({
        message: "Cart Empty",
      });
    }

    const totalAmount = cart.items.reduce(
      (acc, item) =>
        acc + item.product.price * item.quantity,
      0
    );

    const order = await Order.create({
      user: userId,
      customerName,
      customerEmail,
      phone,
      address,

      items: cart.items.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      })),

      totalAmount,
      paymentMethod,
      status: "Pending",
    });

    cart.items = [];
    await cart.save();

    res.status(201).json(order);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET MY ORDERS
const getMyOrders = async (req, res) => {
  try {

    const orders = await Order.find({
      user: req.params.userId,
    })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL ORDERS
const getAllOrders = async (req, res) => {
  try {

    const orders = await Order.find()
      .populate("user")
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE ORDER STATUS
const updateOrderStatus = async (req, res) => {
  try {

    console.log("Order ID :", req.params.id);
    console.log("New Status :", req.body.status);

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order Not Found",
      });
    }

    order.status = req.body.status;

    await order.save();

    console.log("Updated Status :", order.status);

    res.status(200).json(order);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// CUSTOMER CANCEL ORDER

const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order Not Found",
      });
    }

    
    if (order.status !== "Pending") {
      return res.status(400).json({
        message: "Only Pending orders can be cancelled",
      });
    }

    order.status = "Cancelled";

    await order.save();

    res.status(200).json(order);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
};

// DELETE ORDER
const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order Not Found",
      });
    }

    res.status(200).json({
      message: "Order Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
  deleteOrder,
};