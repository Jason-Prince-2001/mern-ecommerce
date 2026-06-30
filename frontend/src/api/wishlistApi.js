import api from "./axiosInstance";

// ==========================
// ADD TO WISHLIST
// ==========================
export const addWishlistAPI = async (data) => {
  const response = await api.post(
    "/wishlist/add",
    data
  );

  return response.data;
};

// ==========================
// GET WISHLIST
// ==========================
export const getWishlistAPI = async (userId) => {
  const response = await api.get(
    `/wishlist/${userId}`
  );

  return response.data;
};

// ==========================
// REMOVE FROM WISHLIST
// ==========================
export const removeWishlistAPI = async (id) => {
  const response = await api.delete(
    `/wishlist/remove/${id}`
  );

  return response.data;
};

// ==========================
// MOVE TO CART
// ==========================
export const moveWishlistToCartAPI = async (id) => {
  const response = await api.put(
    `/wishlist/move/${id}`
  );

  return response.data;
};