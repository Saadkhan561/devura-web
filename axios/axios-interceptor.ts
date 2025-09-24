import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: process.env.BACKEND_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => {
    console.log("Api error", error);
    return Promise.reject(error);
  }
);
