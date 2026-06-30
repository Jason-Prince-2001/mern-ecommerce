import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { getAnalyticsAPI } from "../api/analyticsApi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function AdminAnalytics() {
  const [analytics, setAnalytics] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalProducts: 0,
    revenue: 0,
    productsSold: 0,
    revenueChart: [],
    orderStatus: [],
    topProducts: [],
    recentOrders: [],
    categoryChart: [],
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
  try {
    const data = await getAnalyticsAPI();

    console.log(data);
    console.log(data.categoryChart);

    setAnalytics(data);
  } catch (error) {
    console.log(error);
  }
};
  const downloadReport = () => {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("E-Commerce Analytics Report", 20, 20);

  doc.setFontSize(14);

  doc.text(
    `Total Orders : ${analytics.totalOrders}`,
    20,
    40
  );

  doc.text(
    `Revenue : ₹${analytics.revenue}`,
    20,
    50
  );

  doc.text(
    `Users : ${analytics.totalUsers}`,
    20,
    60
  );

  doc.text(
    `Products : ${analytics.totalProducts}`,
    20,
    70
  );

  doc.text(
    `Products Sold : ${analytics.productsSold}`,
    20,
    80
  );

  autoTable(doc, {

    startY: 95,

    head: [["Top Product", "Sold"]],

    body: analytics.topProducts.map((p) => [
      p.name,
      p.sold,
    ]),

  });

  doc.save("Analytics_Report.pdf");

};

  const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f97316",
  "#dc2626",
  "#9333ea",
  "#06b6d4",
];

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="ml-[250px] w-full p-10">

        <h1 className="text-5xl font-bold">
    Analytics Dashboard
  </h1>

  <button
    onClick={downloadReport}
    className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
  >
    📄 Download Report
  </button>





                {/* Dashboard Cards */}

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-10">

          <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold">Orders</h2>
            <p className="text-5xl mt-5">
              {analytics.totalOrders}
            </p>
          </div>

          <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold">Revenue</h2>
            <p className="text-3xl mt-5">
              ₹{analytics.revenue}
            </p>
          </div>

          <div className="bg-purple-600 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold">Users</h2>
            <p className="text-5xl mt-5">
              {analytics.totalUsers}
            </p>
          </div>

          <div className="bg-orange-500 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold">Products</h2>
            <p className="text-5xl mt-5">
              {analytics.totalProducts}
            </p>
          </div>

          <div className="bg-pink-600 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold">
              Products Sold
            </h2>
            <p className="text-5xl mt-5">
              {analytics.productsSold}
            </p>
          </div>

        </div>

        {/* Revenue Chart */}

        <div className="bg-white rounded-xl shadow-lg p-6 mb-10">

          <h2 className="text-3xl font-bold mb-5">
            Revenue Chart
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <LineChart
              data={analytics.revenueChart}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={3}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

        {/* Order Status Chart */}

        <div className="bg-white rounded-xl shadow-lg p-6">

          <h2 className="text-3xl font-bold mb-5">
            Orders Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <BarChart
              data={analytics.orderStatus}
            >

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="status" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#16a34a"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        {/* Top Selling Products */}

<div className="bg-white rounded-xl shadow-lg p-6 mt-10">

  <h2 className="text-3xl font-bold mb-6">
    🏆 Top Selling Products
  </h2>

  <table className="w-full">

    <thead>

      <tr className="border-b">

        <th className="text-left py-3">
          Rank
        </th>

        <th className="text-left">
          Product
        </th>

        <th className="text-left">
          Sold
        </th>

      </tr>

    </thead>

    <tbody>

      {analytics.topProducts.map(
        (product, index) => (

          <tr
            key={index}
            className="border-b hover:bg-gray-100"
          >

            <td className="py-4 font-bold">
              #{index + 1}
            </td>

            <td>
              {product.name}
            </td>

            <td>
              {product.sold}
            </td>

          </tr>

        )
      )}

    </tbody>

  </table>

</div>

{/* Recent Orders */}

<div className="bg-white rounded-xl shadow-lg p-6 mt-10">

  <h2 className="text-3xl font-bold mb-6">
    🛒 Recent Orders
  </h2>

  <table className="w-full">

    <thead>

      <tr className="border-b">

        <th className="text-left py-3">Customer</th>

        <th className="text-left">Amount</th>

        <th className="text-left">Status</th>

      </tr>

    </thead>

    <tbody>

      {analytics.recentOrders.map((order) => (

        <tr
          key={order._id}
          className="border-b hover:bg-gray-100"
        >

          <td className="py-4">
            {order.customerName}
          </td>

          <td>
            ₹{order.totalAmount}
          </td>

          <td>

            <span
              className={`px-3 py-1 rounded-full text-white
              ${
                order.status === "Delivered"
                  ? "bg-green-600"
                  : order.status === "Pending"
                  ? "bg-yellow-500"
                  : order.status === "Cancelled"
                  ? "bg-red-600"
                  : "bg-blue-600"
              }`}
            >

              {order.status}

            </span>

          </td>

        </tr>

      ))}

    </tbody>

  </table>

</div>

<div className="bg-white rounded-xl shadow-lg p-6 mt-10">

  <h2 className="text-3xl font-bold mb-6">
    🥧 Category Wise Sales
  </h2>

  <ResponsiveContainer width="100%" height={350}>

    <PieChart>

      <Pie
        data={analytics.categoryChart}
        dataKey="value"
        nameKey="name"
        outerRadius={120}
        label
      >

        {analytics.categoryChart.map((entry, index) => (
          <Cell
            key={index}
            fill={COLORS[index % COLORS.length]}
          />
        ))}

      </Pie>

      <Tooltip />

      <Legend />

    </PieChart>

  </ResponsiveContainer>

</div>
              </div>

    </div>
  );
}

export default AdminAnalytics;