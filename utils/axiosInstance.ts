
import axios from "axios";

const axiosInstance = axios.create({
  // baseURL: "https://ruc-api.pripod.com",  
  baseURL: "https://ruc-api-v2.pripod.com",  
  headers: {
    "Content-Type": "application/json",
  },
  // timeout: 15000,
});


axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("[Website API Error]:", error);
    return Promise.reject(error);
  }
);

export { axiosInstance };
