import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validators } from "../validation";
import InputField from "../components/inputfield";
import { toast } from "react-toastify";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const validate = () => {
    let newErrors = {};

    if (!validators.name.test(form.name)) newErrors.name = "Name must contain only alphabets";
    if (!validators.username.test(form.username)) newErrors.username = "Invalid username";
    if (!validators.password.test(form.password)) newErrors.password = "Invalid password";
    if (form.password === form.username) newErrors.password = "Password and Username cannot be same";
    if (form.password !== form.confirm) newErrors.confirm = "Passwords do not match";
    if (!validators.email.test(form.email)) newErrors.email = "Must be a valid Gmail address";
    if (!validators.phone.test(form.phone)) newErrors.phone = "Must include country code (+91...)";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      toast.success("Sign-up successful!", {
        style: {
          background: "#d1fae5", // Tailwind green-100
          color: "#065f46",       // Tailwind green-800
          border: "1px solid #6ee7b7", // Tailwind green-300
        },
        icon: "✅",
      });
      navigate("/login");
    }
  };

  return (
<div
  className="w-full min-h-screen flex items-center justify-center"
  style={{
    background: "linear-gradient(to bottom right, #b2f2f2, #008080)", // light green-ish to teal
  }}
>      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-2xl border border-gray-200 w-full max-w-3xl rounded-xl overflow-hidden transform transition duration-500 hover:scale-[1.01] ease-in-out"
      >
        {/* Header */}
       <div
  className="text-white text-center py-6 px-4 transition-all duration-500"
  style={{ backgroundColor: "#008080" }}
>
  <h2 className="text-3xl font-bold tracking-wide opacity-95">Create New Account</h2>
  <p className="mt-2 font-medium" style={{ color: "#b2f2f2", opacity: 0.9 }}>
    Sign up to get started
  </p>
</div>

        {/* Form fields */}
        <div className="px-8 py-10 space-y-6 transition-opacity duration-500">
          <div className="grid grid-cols-2 gap-6">
            <InputField
              label="Full Name"
              type="text"
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              error={errors.name}
            />
            <InputField
              label="Username"
              type="text"
              value={form.username}
              onChange={(e) => handleChange("username", e.target.value)}
              error={errors.username}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <InputField
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              error={errors.email}
            />
            <InputField
              label="Phone Number"
              type="text"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              error={errors.phone}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <InputField
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              error={errors.password}
            />
            <InputField
              label="Confirm Password"
              type="password"
              value={form.confirm}
              onChange={(e) => handleChange("confirm", e.target.value)}
              error={errors.confirm}
            />
          </div>

          <button
            type="submit"
            className="mt-4 w-full py-2 bg-green-600 hover:bg-green-700 text-white text-lg font-semibold rounded-lg transition-transform duration-200 transform hover:scale-105 shadow-md"
          >
            Sign Up
          </button>

          <p className="mt-5 text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-green-700 font-semibold cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Signup;
