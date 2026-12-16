import axios from "axios";

const api = axios.create({
  baseURL: "https://patient-admission-management-vwrh.onrender.com/api/",
});

export default api;