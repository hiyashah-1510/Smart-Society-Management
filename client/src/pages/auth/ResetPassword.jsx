import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

function ResetPassword() {
  const navigate =
    useNavigate();

  const [formData,
    setFormData] =
    useState({
      email: "",
      otp: "",
      password: "",
      confirmPassword: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      return toast.error(
        "Passwords do not match"
      );
    }

    try {
      const res =
        await axios.post(
          "http://localhost:9013/api/auth/reset-password",
          {
            email:
              formData.email,
            otp:
              formData.otp,
            password:
              formData.password,
          }
        );

      toast.success(
        res.data.message
      );

      navigate("/login");
    } catch (err) {
      toast.error(
        err.response?.data
          ?.message ||
          "Reset failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">

      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">

        <h2 className="text-3xl font-bold text-center mb-2">
          Reset Password
        </h2>

        <p className="text-gray-500 text-center mb-8">
          Enter OTP and new password
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={
              formData.email
            }
            onChange={
              handleChange
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="text"
            name="otp"
            placeholder="OTP"
            value={
              formData.otp
            }
            onChange={
              handleChange
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="New Password"
            value={
              formData.password
            }
            onChange={
              handleChange
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={
              formData.confirmPassword
            }
            onChange={
              handleChange
            }
            className="w-full border p-4 rounded-xl"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl"
          >
            Reset Password
          </button>

        </form>

      </div>

    </div>
  );
}

export default ResetPassword;