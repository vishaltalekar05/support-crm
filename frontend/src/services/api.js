import axios from "axios";

const api = axios.create({
  baseURL: "https://support-crm-production-bca5.up.railway.app/api",
});

export default api;