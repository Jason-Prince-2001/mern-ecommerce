const express = require("express");
const router = express.Router();

const protect = require("../middleware/protect");

const {
  addReview,
  getReviews,
  deleteReview,
} = require("../controllers/reviewController");

// ==========================
// ADD REVIEW (Login Required)
// ==========================
router.post(
  "/add",
  protect,
  addReview
);

// ==========================
// GET REVIEWS (Public)
// ==========================
router.get(
  "/:productId",
  getReviews
);

// ==========================
// DELETE REVIEW (Login Required)
// ==========================
router.delete(
  "/delete/:id",
  protect,
  deleteReview
);

module.exports = router;