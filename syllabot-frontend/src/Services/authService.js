import axios from "axios";
import API_URL from "../config";

// Register a new user
export const registerUser = async (userData) => {
  const res = await axios.post(`${API_URL}/auth/register`, userData, {
    headers: { "Content-Type": "application/json" },
  });
  return res.data;
};

// Login user
export const loginUser = async (userData) => {
  const res = await axios.post(`${API_URL}/auth/login`, userData, {
    headers: { "Content-Type": "application/json" },
    withCredentials: true,
  });
  return res.data;
};

//Logout User
export const logoutUser = async () => {
  const res = await axios.post(`${API_URL}/auth/logout`,{
    withCredentials: true,
  });
  return res.data;
}

// Get profile
export const getProfile = async () => {
  try {
    const res = await axios.get(`${API_URL}/auth/profile`, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    return { message: "Error", error: error.response?.data || error.message };
  }
};
