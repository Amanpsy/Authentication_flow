import React from "react";

const InputField = ({ label, type, value, onChange, error }) => {
  const id = label.replace(/\s+/g, "-").toLowerCase(); // generate a unique id from label

  return (
    <div className="mb-4">
      {/* Properly associate label with input */}
<label htmlFor={id} className="block font-semibold mb-1 text-gray-700">
        {label}
      </label>
      <input
        id={id}   // id must match htmlFor
        type={type}
        value={value}
        onChange={onChange}
  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-blue-500"
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default InputField;
