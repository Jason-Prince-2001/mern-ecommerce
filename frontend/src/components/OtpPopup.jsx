import { useState } from "react";

function OtpPopup({
  onPaid,
  onFailed,
}) {
  const [otp, setOtp] =
    useState("");

 const verifyOTP = () => {
  console.log("Entered OTP:", otp);

  if (otp === "123456") {
    console.log("OTP SUCCESS");
    onPaid();
  } else {
    console.log("OTP FAILED");
    onFailed();
  }
};

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white p-8 rounded-xl w-[350px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          🔐 OTP Verification
        </h1>

        <input
          placeholder="Enter OTP"
          className="border p-3 w-full rounded"
          value={otp}
          onChange={(e) =>
            setOtp(e.target.value)
          }
        />

        <button
          onClick={verifyOTP}
          className="bg-black text-white w-full py-3 rounded mt-6"
        >
          Verify
        </button>

        <p className="text-center mt-4 text-gray-500">
          OTP :
          <b>123456</b>
        </p>

      </div>

    </div>
  );
}

export default OtpPopup;