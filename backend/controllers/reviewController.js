const Review = require("../models/Review");

// ADD REVIEW
const addReview = async (req, res) => {
  try {
    const {
      userId,
      productId,
      rating,
      comment,
    } = req.body;

    // ஒரு user ஒரு productக்கு ஒரு review மட்டும்
    const alreadyReviewed = await Review.findOne({
      user: userId,
      product: productId,
    });

    if (alreadyReviewed) {
      return res.status(400).json({
        message: "You already reviewed this product",
      });
    }

    const review = await Review.create({
      user: userId,
      product: productId,
      rating,
      comment,
    });

    res.status(201).json(review);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET REVIEWS OF PRODUCT
const getReviews = async (req, res) => {
  try {

    const reviews = await Review.find({
      product: req.params.productId,
    })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
};

// DELETE REVIEW
const deleteReview = async (req, res) => {
  try {

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Review Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  addReview,
  getReviews,
  deleteReview,
};