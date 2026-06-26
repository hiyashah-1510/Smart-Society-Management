import { useState } from "react";
import toast from "react-hot-toast";
import { registerUser } from "../../services/authService";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiPhone, FiLock } from "react-icons/fi";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "resident",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await registerUser(formData);

      toast.success("Registration Successful");

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "resident",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 bg-black/10"></div>

      <div className="relative w-full max-w-6xl grid md:grid-cols-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] overflow-hidden shadow-2xl">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center p-12 text-white">
          <h1 className="text-5xl font-bold mb-6">Join Smart Society</h1>

          <p className="text-lg text-white/90 leading-8">
            Create your account and access visitor management, complaints,
            maintenance billing, facility booking, notices, polls, and more.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-10">
            <div className="bg-white/10 rounded-2xl p-4">
              <h3 className="text-2xl font-bold">Secure</h3>
              <p className="text-white/80">JWT Authentication</p>
            </div>

            <div className="bg-white/10 rounded-2xl p-4">
              <h3 className="text-2xl font-bold">Smart</h3>
              <p className="text-white/80">Digital Society</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white p-8 md:p-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-2">
            Create Account
          </h2>

          <p className="text-slate-500 mb-8">Register to continue</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <FiUser className="absolute left-4 top-4 text-slate-400 text-lg" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="relative">
              <FiMail className="absolute left-4 top-4 text-slate-400 text-lg" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                required
              />
            </div>

            <div className="relative">
              <FiPhone className="absolute left-4 top-4 text-slate-400 text-lg" />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
              />
            </div>

            <div className="relative">
              <FiLock className="absolute left-4 top-4 text-slate-400 text-lg" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
                required
              />
            </div>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full py-4 px-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
            >
              <option value="resident">Resident</option>
              <option value="security">Security Staff</option>
              <option value="maintenance">Maintenance Staff</option>
            </select>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:scale-[1.02] transition-all duration-300"
            >
              Create Account
            </button>
          </form>

          <p className="text-center mt-8 text-slate-500">
            Already have an account?{" "}
            <Link to="/" className="text-blue-600 font-semibold">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
