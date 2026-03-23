// src/common/service.js
import axios from "axios";

const BASE_URL = import.meta.env.VITE_AUTH_URL;

//================= AUTH APIs =================

// 🔐 REGISTER API
export const registerUser = async(data) => {
  return axios
    .post(`${BASE_URL}/register`, data)
    .then((res) => res.data)
    .catch((error) => {
      throw error.response?.data?.message || "Registration failed";
    });
};

// 🔐 LOGIN API
export const loginUser = async(data) => {
  return axios
    .post(`${BASE_URL}/login`, data)
    .then((res) => {
      // save user
      if (res.data) {
        localStorage.setItem("user", JSON.stringify(res.data));
      }
      return res.data;
    })
    .catch((error) => {
      throw error.response?.data?.message || "Login failed";
    });
};

export const logout = async () => {
  return axios
    .post(`${BASE_URL}/logout`)
    .then((res) => res.data)
    .catch((error) => {
      throw error.response?.data?.message || "Logout failed";
    });
};

// ================= CONTACT APIs =================

const API = axios.create({
  baseURL: import.meta.env.VITE_CONTACT_URL,
});

// GET all contacts
export const fetchContacts = async () => {
  const res = await API.get("/");
  return res.data;
};

// CREATE contact
export const addContact = async (data) => {
  const res = await API.post("/", data);
  return res.data;
};

// DELETE contact
export const deleteContact = async (id) => {
  const res = await API.delete(`/${id}`);
  return res.data;
};

// TOGGLE FAVORITE
export const toggleFavorite = async (id) => {
  const res = await API.patch(`/${id}/favorite`);
  return res.data;
};

// mark viewed
export const markAsViewed = async (id) => {
  const res = await API.patch(`/${id}/view`);
  return res.data;
};

// get recent
export const fetchRecentContacts = async () => {
  const res = await API.get("/recent");
  return res.data;
};

// clear history
export const clearHistory = async () => {
  const res = await API.delete("/recent");
  return res.data;
};