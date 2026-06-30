import { useState } from "react";

function PaymentPopup({ onSuccess, onClose }) {
  const [cardNumber, setCardNumber] = useState("");
  const [holder, setHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handleNext = () => {
    if (
      !cardNumber ||
      !holder ||
      !expiry ||
      !cvv
    ) {
      alert("Please fill all fields");
      return;
    }

    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white p-8 rounded-xl w-[450px]">

        <h1 className="text-3xl font-bold mb-6 text-center">
          💳 Card Payment
        </h1>

        <input
          placeholder="Card Number"
          className="border p-3 w-full rounded mb-4"
          value={cardNumber}
          onChange={(e) =>
            setCardNumber(e.target.value)
          }
        />

        <input
          placeholder="Card Holder"
          className="border p-3 w-full rounded mb-4"
          value={holder}
          onChange={(e) =>
            setHolder(e.target.value)
          }
        />

        <div className="flex gap-3">

          <input
            placeholder="MM/YY"
            className="border p-3 w-full rounded"
            value={expiry}
            onChange={(e) =>
              setExpiry(e.target.value)
            }
          />

          <input
            placeholder="CVV"
            className="border p-3 w-full rounded"
            value={cvv}
            onChange={(e) =>
              setCvv(e.target.value)
            }
          />

        </div>

        <div className="flex gap-3 mt-6">

          <button
            onClick={onClose}
            className="bg-red-500 text-white w-full py-3 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleNext}
            className="bg-black text-white w-full py-3 rounded"
          >
            Continue
          </button>

        </div>

      </div>

    </div>
  );
}

export default PaymentPopup;