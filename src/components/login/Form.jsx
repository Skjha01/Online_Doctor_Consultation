"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    role: "user", // default
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // ------------------------------
  // Handle Input
  // ------------------------------
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // ------------------------------
  // Submit Login
  // ------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const response = await fetch("https://online-doctor-consultation-backend.onrender.com/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData), // ⬅ backend expects role + email + password
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid credentials");
      }

      // Save JWT
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data._id);
      localStorage.setItem("name", data.name);


      // Redirect based on role
      if (formData.role === "admin") {
        router.push("/admin/AdminDashboard/");
      } else if (formData.role === "doctor") {
        router.push("/doctor");
      } else {
        router.push("/user");
      }
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 px-4">
      <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-xl border border-gray-700 shadow-2xl rounded-2xl p-8 relative">

        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-white">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-400 text-sm mt-2 mb-6">
          Login to your account
        </p>

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-4 bg-red-500/20 text-red-400 p-2 rounded-lg text-center text-sm border border-red-600/30">
            {errorMessage}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Role Selector */}
          <div>
            <label htmlFor="role" className="text-gray-300 text-sm font-semibold">
              Login as
            </label>
            <select
              id="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="user">User</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          {/* Email */}
          <FormField
            id="email"
            label="Email"
            type="email"
            value={formData.email}
            placeholder="you@example.com"
            onChange={handleChange}
          />

          {/* Password with show/hide */}
          <div>
            <label htmlFor="password" className="text-gray-300 text-sm font-semibold">
              Password
            </label>

            <div className="relative mt-1">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-200"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-semibold transition-all ${loading
                ? "bg-blue-500 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-700/40"
              }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center my-6">
          <span className="w-20 h-px bg-gray-700"></span>
          <span className="mx-3 text-gray-500 text-sm">or</span>
          <span className="w-20 h-px bg-gray-700"></span>
        </div>

        {/* Register Link */}
        <p className="text-center text-gray-400 text-sm">
          Don’t have an account?{" "}
          <span
            onClick={() => router.push("/register")}
            className="text-blue-400 font-semibold hover:underline cursor-pointer"
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

/* --------------------------------------------------
   Reusable Input Component
-------------------------------------------------- */
function FormField({ id, label, type, value, onChange, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="text-gray-300 text-sm font-semibold">
        {label}
      </label>

      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        required
        onChange={onChange}
        className="w-full mt-1 p-3 bg-gray-800 border border-gray-700 rounded-lg 
        text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none placeholder-gray-500"
      />
    </div>
  );
}
