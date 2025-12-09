import axios from "axios";
import { API_BASE_URL } from "./config";

// Main axios instance used everywhere
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Save token and apply Authorization header
export function setAuthToken(token) {
  if (token) {
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("authToken", token);
  } else {
    delete apiClient.defaults.headers.common["Authorization"];
    localStorage.removeItem("authToken");
  }
}

// On app start, restore token if any
const savedToken = localStorage.getItem("authToken");
if (savedToken) {
  apiClient.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
}
