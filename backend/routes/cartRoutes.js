const express = require("express");
const router = express.Router();

const {
addToCart,
getCart,
removeCartItem,
increaseQuantity,
decreaseQuantity,
} = require("../controllers/cartController");

router.post("/add", addToCart);

router.get("/:userId", getCart);

router.post("/remove", removeCartItem);

router.put("/increase", increaseQuantity);

router.put("/decrease", decreaseQuantity);

module.exports = router;
