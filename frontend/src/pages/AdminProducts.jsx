
import Sidebar from "../components/Sidebar";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getProducts,
  deleteProduct,
} from "../api/productApi";
import toast from "react-hot-toast";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load products");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      toast.success("Product Deleted Successfully");

      fetchProducts();
    } catch (error) {
      console.log(error);
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[250px] w-full p-10">

        <div className="flex justify-between items-center mb-10">

          <h1 className="text-5xl font-bold">
            Admin Products
          </h1>

          <button
            onClick={() => navigate("/admin/add-product")}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
          >
            + Add Product
          </button>

        </div>

        {products.length === 0 ? (
          <div className="text-center text-2xl font-semibold mt-20">
            No Products Found
          </div>
        ) : (
          <div className="grid md:grid-cols-4 gap-6">

            {products.map((product) => {

              const imageUrl = product.image?.startsWith("http")
                ? product.image
                : `http://localhost:5000${product.image}`;

              return (
                <div
                  key={product._id}
                  className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
                >

                  <img
                    src={imageUrl}
                    alt={product.name}
                    className="w-full h-56 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/300";
                    }}
                  />

                  <h2 className="text-2xl font-bold mt-4">
                    {product.name}
                  </h2>

                  <p className="text-gray-500 mt-2">
                    {product.category}
                  </p>

                  <h3 className="text-3xl font-bold mt-3">
                    ₹{product.price}
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Stock : {product.stock}
                  </p>

                  <div className="flex gap-3 mt-5">

                    <button
                      onClick={() =>
                        navigate(`/admin/edit-product/${product._id}`)
                      }
                      className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
                      className="bg-red-600 hover:bg-red-700 text-white w-full py-3 rounded-xl"
                    >
                      Delete
                    </button>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default AdminProducts;

