import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import toast from "react-hot-toast";

import { addToCart } from "../redux/slices/cartSlice";
import { addToCartAPI } from "../api/cartApi";
import { addWishlistAPI } from "../api/wishlistApi";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  if (!product) return null;

  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `http://localhost:5000${product.image}`;

  // ADD TO CART
  const handleCart = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        toast.error("Please Login First");
        return;
      }

      await addToCartAPI({
        userId: user._id,
        productId: product._id,
        quantity: 1,
      });

      dispatch(addToCart(product));

      toast.success("Product Added To Cart");
    } catch (error) {
      console.log(error);
      toast.error("Failed To Add Cart");
    }
  };

  // ADD TO WISHLIST
  const handleWishlist = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        toast.error("Please Login First");
        return;
      }

      await addWishlistAPI({
        userId: user._id,
        productId: product._id,
      });

      toast.success("Added To Wishlist ❤️");
    } catch (error) {
      console.log(error);

      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Wishlist Failed");
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 duration-300 relative">

      {/* Wishlist */}
      <button
        onClick={handleWishlist}
        className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow text-red-500 hover:scale-110 duration-300"
      >
        <FaHeart size={20} />
      </button>

      {/* Product Image */}
      <Link to={`/product/${product._id}`}>
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-56 object-cover"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300";
          }}
        />
      </Link>

      <div className="p-5">

        {/* Product Name */}
        <Link to={`/product/${product._id}`}>
          <h2 className="text-xl font-bold hover:text-blue-600 duration-300 cursor-pointer">
            {product.name}
          </h2>
        </Link>

        {/* Category */}
        <p className="text-gray-500 mt-1">
          {product.category}
        </p>

        {/* Price */}
        <h3 className="text-2xl font-bold mt-3 text-green-600">
          ₹{product.price}
        </h3>

        {/* Add Cart */}
        <button
          onClick={handleCart}
          className="w-full mt-5 bg-black text-white py-3 rounded-xl hover:bg-gray-800 duration-300"
        >
          Add To Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;