import { useState } from "react";

function UpiPopup({ onClose, onSuccess }) {
  const [upiId, setUpiId] = useState("");

  const handlePay = () => {
    if (!upiId) {
      alert("Enter UPI ID");
      return;
    }

    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white p-8 rounded-2xl w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          📱 UPI Payment
        </h1>

        <div className="flex justify-center gap-5 mb-6 text-5xl">
          🟢 📲 💳
        </div>

        <input
          placeholder="Enter UPI ID (example@upi)"
          className="border p-4 rounded-xl w-full"
          value={upiId}
          onChange={(e) => setUpiId(e.target.value)}
        />

        <button
          onClick={handlePay}
          className="bg-green-600 text-white w-full py-3 rounded-xl mt-6"
        >
          Pay Now
        </button>

        <button
          onClick={onClose}
          className="bg-red-500 text-white w-full py-3 rounded-xl mt-3"
        >
          Cancel
        </button>

      </div>

    </div>
  );
}

export default UpiPopup;