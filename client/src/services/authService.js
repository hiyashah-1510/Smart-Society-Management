import axios from "axios";

const API =
  "http://localhost:9013/api/auth";

export const loginUser =
  async (data) => {
    const res =
      await axios.post(
        `${API}/login`,
        data
      );

    return res.data;
  };

export const registerUser =
  async (data) => {
    const res =
      await axios.post(
        `${API}/register`,
        data
      );

    return res.data;
  };

// Forgot Password
export const forgotPassword =
  async (email) => {
    const res =
      await axios.post(
        `${API}/forgot-password`,
        { email }
      );

    return res.data;
  };

// Reset Password
export const resetPassword =
  async (token, password) => {
    const res =
      await axios.put(
        `${API}/reset-password/${token}`,
        { password }
      );

    return res.data;
  };