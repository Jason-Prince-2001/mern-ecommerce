const express = require("express");
const router = express.Router();

const protect = require("../middleware/protect");
const admin = require("../middleware/admin");

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// GET ALL PRODUCTS (Public)
router.get("/", getProducts);

// GET SINGLE PRODUCT (Public)
router.get("/:id", getProductById);

// ADD PRODUCT (Admin Only)
router.post(
  "/",
  protect,
  admin,
  addProduct
);

// UPDATE PRODUCT (Admin Only)
router.put(
  "/:id",
  protect,
  admin,
  updateProduct
);

// DELETE PRODUCT (Admin Only)
router.delete(
  "/:id",
  protect,
  admin,
  deleteProduct
);

module.exports = router;