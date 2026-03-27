import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080",
});

API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");

    // 🔥 Allow auth APIs without token
    if (req.url.includes("/auth")) {
      return req;
    }

    // 🔥 For protected APIs → require token
    if (!token) {
      console.log("No token → redirecting");
      return Promise.reject("No token");
    }

    req.headers.Authorization = `Bearer ${token}`;
    return req;
  },
  (error) => Promise.reject(error),
);

export default API;
