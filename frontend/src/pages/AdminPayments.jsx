import { useEffect, useState } from "react";
import { getPaymentsAPI } from "../api/paymentApi";

function AdminPayments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const data = await getPaymentsAPI();
      setPayments(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-8">
        💳 Admin Payment History
      </h1>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-black text-white">

            <tr>
              <th className="p-4">Customer</th>
              <th className="p-4">Email</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Method</th>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Status</th>
            </tr>

          </thead>

          <tbody>

            {payments.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="text-center p-8"
                >
                  No Payments Found
                </td>
              </tr>
            ) : (
              payments.map((payment) => (
                <tr
                  key={payment._id}
                  className="border-b hover:bg-gray-100"
                >
                  <td className="p-4">
                    {payment.user?.name}
                  </td>

                  <td className="p-4">
                    {payment.user?.email}
                  </td>

                  <td className="p-4">
                    ₹{payment.amount}
                  </td>

                  <td className="p-4">
                    {payment.paymentMethod}
                  </td>

                  <td className="p-4">
                    {payment.transactionId}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-4 py-2 rounded-full text-white ${
                        payment.paymentStatus === "Paid"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {payment.paymentStatus}
                    </span>
                  </td>
                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminPayments;