import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { addProduct } from "../api/productApi";
import toast from "react-hot-toast";

function AdminAddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: "",
    stock: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });

      toast.success("Product Added Successfully");

      navigate("/admin/products");
    } catch (error) {
      console.log(error);
      toast.error("Failed To Add Product");
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-[250px] w-full p-10">
        <h1 className="text-4xl font-bold mb-8">
          Add Product
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg space-y-5 max-w-3xl"
        >
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            className="w-full border p-3 rounded-lg"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            className="w-full border p-3 rounded-lg"
            value={form.price}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            rows="4"
            className="w-full border p-3 rounded-lg"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category (Shoes, Mobiles...)"
            className="w-full border p-3 rounded-lg"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL or /uploads/image.jpg"
            className="w-full border p-3 rounded-lg"
            value={form.image}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            className="w-full border p-3 rounded-lg"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg"
            >
              Add Product
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/products")}
              className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminAddProduct;