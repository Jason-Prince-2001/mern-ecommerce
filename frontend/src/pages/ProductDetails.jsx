import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FaHeart } from "react-icons/fa";
import { useDispatch } from "react-redux";

import { addToCart } from "../redux/slices/cartSlice";
import { getProductById } from "../api/productApi";
import { addToCartAPI } from "../api/cartApi";
import { addWishlistAPI } from "../api/wishlistApi";
import {
  addReviewAPI,
  getReviewsAPI,
} from "../api/reviewApi";



function ProductDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [rating, setRating] = useState(5);
const [comment, setComment] = useState("");
const [reviews, setReviews] = useState([]);

const averageRating =
  reviews.length > 0
    ? (
        reviews.reduce(
          (sum, review) => sum + review.rating,
          0
        ) / reviews.length
      ).toFixed(1)
    : 0;
  useEffect(() => {
  fetchProduct();
  fetchReviews();
}, []);

  const fetchProduct = async () => {
    try {
      const data = await getProductById(id);
      setProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchReviews = async () => {
  try {
    const data = await getReviewsAPI(id);
    setReviews(data);
  } catch (error) {
    console.log(error);
  }
};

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
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Wishlist Failed");
      }
    }
  };

  const submitReview = async () => {
  try {

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (!user) {
      toast.error("Please Login First");
      return;
    }

    if (comment.trim() === "") {
      toast.error("Enter Comment");
      return;
    }

 await addReviewAPI({
  userId: user._id,
  productId: product._id,
  rating,
  comment,
});

fetchReviews();

toast.success("Review Added Successfully");
    setRating(5);
    setComment("");

  } catch (error) {

    console.log(error);

    if (error.response?.data?.message) {
      toast.error(
        error.response.data.message
      );
    } else {
      toast.error(
        "Failed To Add Review"
      );
    }

  }
};

  if (!product) {
    return (
      <div className="text-center text-2xl mt-20">
        Loading...
      </div>
    );
  }

  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `http://localhost:5000${product.image}`;

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="bg-white rounded-2xl shadow-xl p-8 grid md:grid-cols-2 gap-10">

        {/* LEFT */}

        <div>

          <img
            src={imageUrl}
            alt={product.name}
            className="w-full rounded-xl"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/500";
            }}
          />

        </div>

        {/* RIGHT */}

        <div>

          <h1 className="text-4xl font-bold">

            {product.name}

          </h1>

          <p className="text-gray-500 mt-3">

            Category : {product.category}

          </p>

          <h2 className="text-3xl text-green-600 font-bold mt-5">

            ₹{product.price}

          </h2>

          <p className="mt-6 leading-8">

            {product.description}

          </p>

          <h3 className="mt-5 font-bold">

            Stock : {product.stock}

          </h3>

          <div className="flex gap-5 mt-8">

            <button
              onClick={handleCart}
              className="bg-black text-white px-8 py-3 rounded-xl hover:bg-gray-800"
            >
              🛒 Add To Cart
            </button>

            <button
              onClick={handleWishlist}
              className="bg-red-600 text-white px-8 py-3 rounded-xl hover:bg-red-700 flex items-center gap-2"
            >
              <FaHeart />
              Wishlist
            </button>

          </div>

        {/* Review Form */}
    <div className="bg-white rounded-2xl shadow-xl p-8 mt-10">

      <h2 className="text-3xl font-bold mb-6">
        Write a Review
      </h2>

      <div className="mb-5">

        <label className="font-bold">
          Rating
        </label>

    <select
          value={rating}
          onChange={(e) =>
            setRating(Number(e.target.value))
          }
          className="border p-3 rounded-xl w-full mt-2"
        >
          <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
          <option value={4}>⭐⭐⭐⭐ (4)</option>
          <option value={3}>⭐⭐⭐ (3)</option>
          <option value={2}>⭐⭐ (2)</option>
          <option value={1}>⭐ (1)</option>
        </select>

      </div>

      <div className="mb-5">

        <label className="font-bold">
          Comment
        </label>

        <textarea
          rows="5"
          value={comment}
          onChange={(e) =>
            setComment(e.target.value)
          }
          className="border rounded-xl w-full p-3 mt-2"
          placeholder="Write your review..."
        />

      </div>

      <button
        onClick={submitReview}
        className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
      >
        Submit Review
      </button>
</div>

<div className="bg-white rounded-2xl shadow-xl p-8 mt-10">

  <h2 className="text-3xl font-bold mb-6">
    Reviews
  </h2>

  <h3 className="text-2xl font-bold text-yellow-500 mb-6">
    ⭐ {averageRating} / 5
    <span className="text-gray-500 text-lg ml-3">
      ({reviews.length} Reviews)
    </span>
  </h3>

  {reviews.length === 0 ? (

    <p>No Reviews Yet.</p>

  ) : (

    reviews.map((review) => (

      <div
        key={review._id}
        className="border-b py-5"
      >

        <h3 className="font-bold text-xl">
          {review.user?.name}
        </h3>

        <p className="text-yellow-500 mt-1">
          {"⭐".repeat(review.rating)}
        </p>

        <p className="mt-2">
          {review.comment}
        </p>

        <p className="text-gray-500 text-sm mt-2">
          {new Date(
            review.createdAt
          ).toLocaleDateString()}
        </p>

      </div>

    ))

  )}

</div>

        </div>

      </div>

    </div>

    
  );
}

export default ProductDetails;