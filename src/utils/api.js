import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL // your Django base URL
});

export default api;
