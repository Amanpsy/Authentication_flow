import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { validators } from "../validation";
import InputField from "../components/inputfield";
import Button from "../components/button";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const validate = () => {
    let newErrors = {};
    if (!validators.username.test(form.username)) newErrors.username = "Invalid username";
    if (!validators.password.test(form.password)) newErrors.password = "Invalid password";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login Successful ✅");
    }
  };

  return (
    <div
      className="flex items-center justify-center w-full min-h-screen"
      style={{
        background: "linear-gradient(to bottom right, #b2f2f2, #008080)", // light green to teal
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg border border-gray-200 w-full max-w-md rounded-xl overflow-hidden transform transition duration-500 hover:scale-[1.02] ease-in-out"
      >
        {/* Header */}
        <div
          className="text-white text-center py-6 px-4 transition-all duration-500"
          style={{ backgroundColor: "#008080" }}
        >
          <h3 className="text-3xl font-bold tracking-wide opacity-95">Login</h3>
          <p className="mt-2 font-medium" style={{ color: "#b2f2f2", opacity: 0.9 }}>
            Sign in to continue
          </p>
        </div>

        {/* Fields */}
        <div className="px-8 py-10 space-y-6 transition-opacity duration-500">
          <InputField
            label="Username"
            type="text"
            value={form.username}
            onChange={(e) => handleChange("username", e.target.value)}
            error={errors.username}
          />
          <InputField
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
            error={errors.password}
          />

          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-transform duration-200 transform hover:scale-105 shadow-md"
          >
            Login
          </Button>

          <p className="mt-4 text-center text-gray-600 text-sm">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-green-700 font-semibold cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
