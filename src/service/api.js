import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3000" });
api.interceptors.response.use(
  (respons) => respons.data,
  (error) => Promise.reject(error),
);

export default api;
