const Wishlist = require("../models/Wishlist");
const Cart = require("../models/Cart");


// ADD TO WISHLIST
const addToWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const alreadyExists = await Wishlist.findOne({
      user: userId,
      product: productId,
    });

    if (alreadyExists) {
      return res.status(400).json({
        message: "Product already in Wishlist",
      });
    }

    const wishlist = await Wishlist.create({
      user: userId,
      product: productId,
    });

    res.status(201).json(wishlist);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET WISHLIST
const getWishlist = async (req, res) => {
  try {

    const wishlist = await Wishlist.find({
      user: req.params.userId,
    }).populate("product");

    res.status(200).json(wishlist);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// REMOVE FROM WISHLIST
const removeWishlist = async (req, res) => {
  try {

    await Wishlist.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Removed Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// MOVE TO CART
const moveToCart = async (req, res) => {
  try {

    const wishlist = await Wishlist.findById(req.params.id);

    if (!wishlist) {
      return res.status(404).json({
        message: "Wishlist Item Not Found",
      });
    }

    let cart = await Cart.findOne({
      user: wishlist.user,
    });

    if (!cart) {
      cart = await Cart.create({
        user: wishlist.user,
        items: [],
      });
    }

    const exists = cart.items.find(
      (item) =>
        item.product.toString() ===
        wishlist.product.toString()
    );

    if (exists) {

      exists.quantity += 1;

    } else {

      cart.items.push({
        product: wishlist.product,
        quantity: 1,
      });

    }

    await cart.save();

    await Wishlist.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Moved to Cart",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  addToWishlist,
  getWishlist,
  removeWishlist,
  moveToCart,
};