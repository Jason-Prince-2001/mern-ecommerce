import { useState } from "react";
import { useSelector } from "react-redux";
import { placeOrderAPI } from "../api/orderApi";
import PaymentPopup from "../components/PaymentPopup";
import OtpPopup from "../components/OtpPopup";
import { createPaymentAPI } from "../api/paymentApi";
import UpiPopup from "../components/UpiPopup";

function Checkout() {

const cartItems = useSelector(
(state) => state.cart.cartItems
);

const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [email, setEmail] = useState("");
const [phone, setPhone] = useState("");
const [address, setAddress] = useState("");

const [paymentMethod, setPaymentMethod] =
useState("COD");

const [showPopup, setShowPopup] =
useState(false);

const [showPayment, setShowPayment] = useState(false);

const [showOTP, setShowOTP] = useState(false);

const [showUPI, setShowUPI] = useState(false);

const [orderResponse, setOrderResponse] =
  useState(null);

const handleOrder = async () => {
  try {

    const currentUser = JSON.parse(
      localStorage.getItem("user")
    );

    const orderData = {
      userId: currentUser._id,

      customerName:
        firstName + " " + lastName,

      customerEmail: email,

      phone,

      address,

      paymentMethod,
    };

    const response =
      await placeOrderAPI(orderData);

    console.log(response);

    setOrderResponse(response);

    if (paymentMethod === "CARD") {

  setShowPayment(true);

}
else if (paymentMethod === "UPI") {

  setShowUPI(true);

}
else {

  setShowPopup(true);

  setTimeout(() => {
    setShowPopup(false);
  }, 2500);

}
  } catch (error) {
  console.log("STATUS:", error.response?.status);
  console.log("DATA:", error.response?.data);
}
};

// ==========================
// PAYMENT SUCCESS
// ==========================
const handlePaymentSuccess = async () => {
  try {
    setShowOTP(false);

    const currentUser = JSON.parse(
      localStorage.getItem("user")
    );

    await createPaymentAPI({
      user: currentUser._id,
      order: orderResponse._id,
      amount: orderResponse.totalAmount,
      paymentMethod: "Card",
      paymentStatus: "Paid",
    });

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 2500);

  } 
   catch (error) {
  console.log("STATUS:", error.response?.status);
  console.log("DATA:", error.response?.data);
  }
};

// ==========================
// PAYMENT FAILED
// ==========================
const handlePaymentFailed = async () => {
  try {

    setShowOTP(false);

    const currentUser = JSON.parse(
      localStorage.getItem("user")
    );

    await createPaymentAPI({
      user: currentUser._id,
      order: orderResponse._id,
      amount: orderResponse.totalAmount,
      paymentMethod: "Card",
      paymentStatus: "Failed",
    });

    alert("❌ Payment Failed");

  } 
  catch (error) {
  console.log("STATUS:", error.response?.status);
  console.log("DATA:", error.response?.data);
  }
};

return (
  <div className="min-h-screen bg-gray-100 p-10 relative">

    <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-lg">

      <h1 className="text-4xl font-bold mb-8 text-center">
        🛒 Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-5">

        <input
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="border p-4 rounded-xl outline-none"
          placeholder="First Name"
        />

        <input
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="border p-4 rounded-xl outline-none"
          placeholder="Last Name"
        />

      </div>

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-4 rounded-xl w-full mt-5 outline-none"
        placeholder="Email Address"
      />

      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border p-4 rounded-xl w-full mt-5 outline-none"
        placeholder="Phone Number"
      />

      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="border p-4 rounded-xl w-full mt-5 h-32 outline-none"
        placeholder="Shipping Address"
      />

      <select
        className="border p-4 rounded-xl w-full mt-5 outline-none"
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
      >
        <option value="COD">
          Cash On Delivery
        </option>

        <option value="UPI">
          UPI Payment
        </option>

        <option value="CARD">
          Credit / Debit Card
        </option>
      </select>

      <button
        onClick={handleOrder}
        className="bg-black text-white w-full py-4 rounded-xl mt-8"
      >
        Place Order
      </button>

    </div>

    {/* SUCCESS POPUP */}
    {showPopup && (
      <div className="fixed inset-0 flex items-center justify-center bg-black/40">

        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">

          <h2 className="text-2xl font-bold text-green-600">
            🎉 Order Placed Successfully!
          </h2>

          <p className="text-gray-600 mt-2">
            Thank you for your purchase
          </p>

        </div>

      </div>
    )}

    {/* PAYMENT POPUP */}
    {showPayment && (
      <PaymentPopup
        onClose={() => setShowPayment(false)}
        onSuccess={() => {
          setShowPayment(false);
          setShowOTP(true);
        }}
      />
    )}

    {showUPI && (
  <UpiPopup
    onClose={() => setShowUPI(false)}
    onSuccess={() => {
      setShowUPI(false);
      setShowOTP(true);
    }}
  />
)}

    {/* OTP POPUP */}
    {showOTP && (
      <OtpPopup
        onPaid={handlePaymentSuccess}
        onFailed={handlePaymentFailed}
      />
    )}

  </div>
);

}

export default Checkout;