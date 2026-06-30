
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getProducts, updateProduct } from "../api/productApi";
import toast from "react-hot-toast";

function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: "",
    stock: "",
  });

  useEffect(() => {
    loadProduct();
  }, []);

  const loadProduct = async () => {
    try {
      const products = await getProducts();

      const product = products.find((p) => p._id === id);

      if (product) {
        setForm(product);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateProduct(id, form);

      toast.success("Product Updated Successfully");

      navigate("/admin/products");

    } catch (error) {
      console.log(error);
      toast.error("Update Failed");
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <div className="ml-[250px] w-full p-10">

        <h1 className="text-4xl font-bold mb-8">
          Edit Product
        </h1>

        <form
          onSubmit={handleUpdate}
          className="bg-white p-8 rounded-xl shadow-lg space-y-5"
        >

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <textarea
            rows="4"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <input
            type="text"
            name="image"
            value={form.image}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <button
            className="bg-green-600 text-white px-8 py-3 rounded-lg"
          >
            Update Product
          </button>

        </form>

      </div>

    </div>
  );
}

export default AdminEditProduct;

