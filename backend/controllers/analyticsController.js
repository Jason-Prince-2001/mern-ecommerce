const Order = require("../models/Order");
const User = require("../models/User");
const Product = require("../models/Product");

const getAnalytics = async (req, res) => {
  try {
    // Total Counts
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();

    // Get Orders
    const orders = await Order.find()
  .populate("items.product")
  .sort({ createdAt: -1 });

    // Total Revenue
    const revenue = orders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );

    // Total Products Sold
    let productsSold = 0;

    orders.forEach((order) => {
      order.items.forEach((item) => {
        productsSold += item.quantity;
      });
    });

    // Revenue Chart (Sample Data)
    const revenueChart = [
      { month: "Jan", revenue: 12000 },
      { month: "Feb", revenue: 18000 },
      { month: "Mar", revenue: 15000 },
      { month: "Apr", revenue: 25000 },
      { month: "May", revenue: 21000 },
      { month: "Jun", revenue: revenue },
    ];

    // Top Selling Products
const productSales = {};

orders.forEach((order) => {
  order.items.forEach((item) => {
    if (!item.product) return;

    const id = item.product._id.toString();

    productSales[id] =
      (productSales[id] || 0) + item.quantity;
  });
});

const products = await Product.find();

const topProducts = products
  .map((product) => ({
    name: product.name,
    sold: productSales[product._id.toString()] || 0,
  }))
  .sort((a, b) => b.sold - a.sold)
  .slice(0, 5);

  // Category Wise Sales
// Category Wise Sales
const categorySales = {};

orders.forEach((order) => {
  order.items.forEach((item) => {
    if (!item.product) return;

    const category = item.product.category;

    if (categorySales[category]) {
      categorySales[category] += item.quantity;
    } else {
      categorySales[category] = item.quantity;
    }
  });
});

const categoryChart = Object.entries(categorySales).map(
  ([name, value]) => ({
    name,
    value,
  })
);


    // Order Status Chart
    const orderStatus = [
      {
        status: "Pending",
        count: orders.filter(
          (o) => o.status === "Pending"
        ).length,
      },
      {
        status: "Shipped",
        count: orders.filter(
          (o) => o.status === "Shipped"
        ).length,
      },
      {
        status: "Delivered",
        count: orders.filter(
          (o) => o.status === "Delivered"
        ).length,
      },
      {
        status: "Cancelled",
        count: orders.filter(
          (o) => o.status === "Cancelled"
        ).length,
      },
    ];

    res.status(200).json({
      totalOrders,
      totalUsers,
      totalProducts,
      revenue,
      productsSold,
      revenueChart,
      orderStatus,
      topProducts,
      recentOrders: orders.slice(0, 5),
      categoryChart,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAnalytics,
};