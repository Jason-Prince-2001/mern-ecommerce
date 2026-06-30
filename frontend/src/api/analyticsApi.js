import axios from "axios";

const API = "http://localhost:5000/api/analytics";

export const getAnalyticsAPI = async () => {

  const response = await axios.get(API);

  return response.data;

};