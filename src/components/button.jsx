import React from "react";

const Button = ({ children, onClick, type = "button", className = "" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
