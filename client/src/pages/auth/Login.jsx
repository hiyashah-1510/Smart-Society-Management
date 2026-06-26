import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";
import toast from "react-hot-toast";
import { loginUser } from "../../services/authService";

function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      const data = await loginUser(formData);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Login Successful");

      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center px-4">
      <div className="relative w-full max-w-5xl grid md:grid-cols-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] overflow-hidden shadow-2xl">
        <div className="hidden md:flex flex-col justify-center p-12 text-white">
          <h1 className="text-5xl font-bold mb-6">Smart Society</h1>

          <p className="text-lg text-white/90 leading-8">
            Manage residents, visitors, complaints, billing and facilities from
            one platform.
          </p>
        </div>

        <div className="bg-white p-10 md:p-14">
          <h2 className="text-4xl font-bold text-slate-800 mb-2">
            Welcome Back
          </h2>

          <p className="text-slate-500 mb-8">Login to continue</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <FiMail className="absolute top-4 left-4 text-slate-400" />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
              />
            </div>

            <div className="relative">
              <FiLock className="absolute top-4 left-4 text-slate-400" />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full pl-12 pr-4 py-4 border border-slate-200 rounded-2xl outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold"
            >
              Login
            </button>
          </form>

          <div className="mt-4 text-right">
            <Link
              to="/forgot-password"
              className="text-blue-600 text-sm font-medium hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <p className="text-center mt-6 text-slate-500">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600 font-semibold">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
