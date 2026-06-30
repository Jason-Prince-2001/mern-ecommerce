import api from "./axiosInstance";

// ==========================
// ADD TO CART
// ==========================
export const addToCartAPI = async (data) => {
  const response = await api.post(
    "/cart/add",
    data
  );

  return response.data;
};

// ==========================
// GET CART
// ==========================
export const getCartAPI = async (userId) => {
  const response = await api.get(
    `/cart/${userId}`
  );

  return response.data;
};

// ==========================
// REMOVE FROM CART
// ==========================
export const removeCartAPI = async (data) => {
  const response = await api.post(
    "/cart/remove",
    data
  );

  return response.data;
};

// ==========================
// INCREASE QUANTITY
// ==========================
export const increaseQtyAPI = async (data) => {
  const response = await api.put(
    "/cart/increase",
    data
  );

  return response.data;
};

// ==========================
// DECREASE QUANTITY
// ==========================
export const decreaseQtyAPI = async (data) => {
  const response = await api.put(
    "/cart/decrease",
    data
  );

  return response.data;
};