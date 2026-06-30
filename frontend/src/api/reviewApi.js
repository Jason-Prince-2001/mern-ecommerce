import axios from "axios";

const API_URL = "http://localhost:5000/api/reviews";

// ADD REVIEW
export const addReviewAPI = async (data) => {
  const response = await axios.post(
    `${API_URL}/add`,
    data
  );

  return response.data;
};

// GET REVIEWS
export const getReviewsAPI = async (
  productId
) => {
  const response = await axios.get(
    `${API_URL}/${productId}`
  );

  return response.data;
};

// DELETE REVIEW
export const deleteReviewAPI = async (
  id
) => {
  const response = await axios.delete(
    `${API_URL}/delete/${id}`
  );

  return response.data;
};