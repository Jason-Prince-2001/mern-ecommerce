import axios from "axios";

const API_URL = "http://localhost:5000/api/payments";

// ==========================
// CREATE PAYMENT
// ==========================
export const createPaymentAPI = async (paymentData) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(
    API_URL,
    paymentData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// ==========================
// USER PAYMENT HISTORY
// ==========================
export const getMyPaymentsAPI = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}/my`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// ==========================
// ADMIN PAYMENT HISTORY
// ==========================
export const getPaymentsAPI = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    API_URL,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};