const express = require("express");
const router = express.Router();

const protect = require("../middleware/protect");

const {
  addToWishlist,
  getWishlist,
  removeWishlist,
  moveToCart,
} = require("../controllers/wishlistController");

// ==========================
// ADD TO WISHLIST
// ==========================
router.post(
  "/add",
  protect,
  addToWishlist
);

// ==========================
// GET WISHLIST
// ==========================
router.get(
  "/:userId",
  protect,
  getWishlist
);

// ==========================
// REMOVE FROM WISHLIST
// ==========================
router.delete(
  "/remove/:id",
  protect,
  removeWishlist
);

// ==========================
// MOVE TO CART
// ==========================
router.put(
  "/move/:id",
  protect,
  moveToCart
);

module.exports = router;