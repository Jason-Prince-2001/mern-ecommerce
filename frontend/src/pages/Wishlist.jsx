
import { useEffect, useState } from "react";

import {
  getWishlistAPI,
  removeWishlistAPI,
  moveWishlistToCartAPI,
} from "../api/wishlistApi";

import toast from "react-hot-toast";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {

    try {

      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const data =
        await getWishlistAPI(user._id);

      setWishlist(data);

    } catch (error) {

      console.log(error);

    }

  };

  // REMOVE

  const removeItem = async (id) => {

    try {

      await removeWishlistAPI(id);

      toast.success("Removed");

      fetchWishlist();

    } catch (error) {

      console.log(error);

    }

  };

  // MOVE TO CART

  const moveToCart = async (id) => {

    try {

      await moveWishlistToCartAPI(id);

      toast.success("Moved To Cart");

      fetchWishlist();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-10">

        ❤️ Wishlist

      </h1>

      {wishlist.length === 0 ? (

        <h2 className="text-2xl">

          Wishlist Empty

        </h2>

      ) : (

        wishlist.map((item) => (

          <div
            key={item._id}
            className="bg-white p-5 rounded-xl shadow mb-5 flex justify-between items-center"
          >

            <div>

              <img
                src={`http://localhost:5000${item.product.image}`}
                alt=""
                className="w-28 h-28 object-cover rounded"
              />

            </div>

            <div className="flex-1 ml-6">

              <h2 className="text-2xl font-bold">

                {item.product.name}

              </h2>

              <p className="text-gray-500">

                {item.product.category}

              </p>

              <h3 className="font-bold mt-2">

                ₹{item.product.price}

              </h3>

            </div>

            <div className="flex gap-3">

              <button
                onClick={() =>
                  moveToCart(item._id)
                }
                className="bg-black text-white px-5 py-2 rounded"
              >
                🛒 Move To Cart
              </button>

              <button
                onClick={() =>
                  removeItem(item._id)
                }
                className="bg-red-600 text-white px-5 py-2 rounded"
              >
                ❌ Remove
              </button>

            </div>

          </div>

        ))

      )}

    </div>

  );

}

export default Wishlist;

