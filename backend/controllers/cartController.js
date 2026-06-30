const Cart = require("../models/Cart");

// ADD TO CART
const addToCart = async (req, res) => {
try {
const { userId, productId, quantity } = req.body;


let cart = await Cart.findOne({ user: userId });

if (!cart) {
  cart = await Cart.create({
    user: userId,
    items: [
      {
        product: productId,
        quantity,
      },
    ],
  });
} else {
  const itemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({
      product: productId,
      quantity,
    });
  }

  await cart.save();
}

res.status(200).json({
  message: "Product Added To Cart",
  cart,
});


} catch (error) {
res.status(500).json({
message: error.message,
});
}
};

// GET CART
const getCart = async (req, res) => {
try {
const cart = await Cart.findOne({
user: req.params.userId,
}).populate("items.product");


res.status(200).json(cart);


} catch (error) {
res.status(500).json({
message: error.message,
});
}
};

// REMOVE ITEM
const removeCartItem = async (req, res) => {
try {
const { userId, productId } = req.body;


const cart = await Cart.findOne({
  user: userId,
});

cart.items = cart.items.filter(
  (item) => item.product.toString() !== productId
);

await cart.save();

res.status(200).json(cart);


} catch (error) {
res.status(500).json({
message: error.message,
});
}
};

// INCREASE QTY
const increaseQuantity = async (req, res) => {
try {
const { userId, productId } = req.body;


const cart = await Cart.findOne({
  user: userId,
});

const item = cart.items.find(
  (i) => i.product.toString() === productId
);

if (item) {
  item.quantity += 1;
}

await cart.save();

res.status(200).json(cart);


} catch (error) {
res.status(500).json({
message: error.message,
});
}
};

// DECREASE QTY
const decreaseQuantity = async (req, res) => {
try {
const { userId, productId } = req.body;


const cart = await Cart.findOne({
  user: userId,
});

const item = cart.items.find(
  (i) => i.product.toString() === productId
);

if (item && item.quantity > 1) {
  item.quantity -= 1;
}

await cart.save();

res.status(200).json(cart);


} catch (error) {
res.status(500).json({
message: error.message,
});
}
};

module.exports = {
addToCart,
getCart,
removeCartItem,
increaseQuantity,
decreaseQuantity,
};
