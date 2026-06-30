
import { useEffect, useState } from "react";

import {
  getAllOrdersAPI,
  updateOrderStatusAPI,
  deleteOrderAPI,
} from "../api/orderApi";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await getAllOrdersAPI();
      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await updateOrderStatusAPI(id, status);
      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteOrder = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this order?"
    );

    if (!confirmDelete) return;

    try {
      await deleteOrderAPI(id);

      alert("Order Deleted Successfully");

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-10">
        Admin Orders
      </h1>

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white p-5 rounded-xl shadow mb-5"
        >
          <h2 className="font-bold text-xl">
            {order.customerName}
          </h2>

          <p>{order.customerEmail}</p>

          <p>{order.phone}</p>

          <p>{order.address}</p>

          <h3 className="mt-4 font-bold">
            Products
          </h3>

          {order.items.map((item) => (
            <div key={item._id}>
              {item.product?.name} × {item.quantity}
            </div>
          ))}

          <p className="mt-3 font-bold">
            ₹{order.totalAmount}
          </p>

          <p className="mt-3">
            Status :
            <span className="font-bold ml-2">
              {order.status}
            </span>
          </p>

          <select
            value={order.status}
            onChange={(e) =>
              updateStatus(
                order._id,
                e.target.value
              )
            }
            className="border p-2 mt-3 rounded"
          >
            <option value="Pending">
              Pending
            </option>

            <option value="Shipped">
              Shipped
            </option>

            <option value="Delivered">
              Delivered
            </option>

            <option value="Cancelled">
              Cancelled
            </option>
          </select>

          <br />

          <button
            onClick={() =>
              deleteOrder(order._id)
            }
            className="bg-red-600 text-white px-5 py-2 rounded mt-4 hover:bg-red-700"
          >
            Delete Order
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;

