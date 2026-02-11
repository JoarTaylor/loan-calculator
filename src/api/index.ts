import axios from "axios";
import AppApi from "./endpoints";

const axiosInstance = axios.create({
  baseURL: "https://loancalculator-ivory.vercel.app/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

const api = new AppApi(axiosInstance);

export default api;
