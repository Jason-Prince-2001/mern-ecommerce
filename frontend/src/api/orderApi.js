import api from "./axiosInstance";

// ==========================
// PLACE ORDER
// ==========================
export const placeOrderAPI = async (data) => {
  const response = await api.post(
    "/orders/place",
    data
  );

  return response.data;
};

// ==========================
// MY ORDERS
// ==========================
export const getMyOrdersAPI = async (
  userId
) => {
  const response = await api.get(
    `/orders/myorders/${userId}`
  );

  return response.data;
};

// ==========================
// ADMIN - ALL ORDERS
// ==========================
export const getAllOrdersAPI = async () => {
  const response = await api.get(
    "/orders/all"
  );

  return response.data;
};

// ==========================
// ADMIN - UPDATE STATUS
// ==========================
export const updateOrderStatusAPI = async (
  id,
  status
) => {
  const response = await api.put(
    `/orders/status/${id}`,
    {
      status,
    }
  );

  return response.data;
};

// ==========================
// CUSTOMER - CANCEL ORDER
// ==========================
export const cancelOrderAPI = async (
  id
) => {
  const response = await api.put(
    `/orders/cancel/${id}`
  );

  return response.data;
};

// ==========================
// CUSTOMER - DELETE ORDER
// ==========================
export const deleteOrderAPI = async (
  id
) => {
  const response = await api.delete(
    `/orders/delete/${id}`
  );

  return response.data;
};