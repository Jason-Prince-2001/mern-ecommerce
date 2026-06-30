import { useEffect, useState } from "react";

import {
  getMyOrdersAPI,
  cancelOrderAPI,
} from "../api/orderApi";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("user")
      );

      const data = await getMyOrdersAPI(
        user._id
      );

      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  const cancelOrder = async (id) => {
    try {
      await cancelOrderAPI(id);

      alert("Order Cancelled Successfully");

      fetchOrders();
    } catch (error) {
      console.log(error);
      alert("Cannot Cancel Order");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-10">
        My Orders
      </h1>

      {orders.map((order) => (

        <div
          key={order._id}
          className="bg-white p-6 rounded-xl shadow mb-6"
        >

          <h2 className="font-bold text-xl">
            Order ID
          </h2>

          <p>{order._id}</p>

          <p className="mt-3">
            <b>Status :</b>{" "}
            {order.status}
          </p>

          <p className="mt-2">
            <b>Total :</b> ₹
            {order.totalAmount}
          </p>

          <div className="mt-5">

            <h3 className="font-bold mb-2">
              Products
            </h3>

            {order.items.map((item) => (

              <div
                key={item._id}
                className="border-b py-2"
              >
                {item.product?.name}
                {"  "}
                ×
                {" "}
                {item.quantity}
              </div>

            ))}

          </div>

          {/* Cancel Button */}

          {order.status === "Pending" && (

            <button
              onClick={() =>
                cancelOrder(order._id)
              }
              className="mt-5 bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700"
            >
              Cancel Order
            </button>

          )}

          {order.status === "Cancelled" && (

            <p className="text-red-600 font-bold mt-5">
              Order Cancelled
            </p>

          )}

        </div>

      ))}

    </div>
  );
}

export default MyOrders;