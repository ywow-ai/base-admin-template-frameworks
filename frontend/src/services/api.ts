import axios from "axios";

export const client = axios.create({
  baseURL: "http://localhost:8100",
  withXSRFToken: true,
  withCredentials: true,
});
