import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8100",
  withXSRFToken: true,
  withCredentials: true,
});
