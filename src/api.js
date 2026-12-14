import axios from "axios";

// Same-origin API: Vite proxies /api to the backend in dev, Vercel rewrites it in prod.
const api = axios.create({ baseURL: "/api" });

// Attach the JWT to every request
api.interceptors.request.use((config) => {
  const token = JSON.parse(localStorage.getItem("token"));
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
