import React from "react";

const Input = ({
  type = "text",
  placeholder = "",
  className = "",
  size = "md",
  disabled = false,
  error = false,
  ...props
}) => {
  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-5 py-3 text-lg",
  };

  return (
    <input
      type={type}
      placeholder={placeholder}
      disabled={disabled}
      className={`
        bg-gray-800 text-white border-2 rounded-lg
        focus:outline-none transition-all duration-300
        ${error ? "border-red-500 focus:border-red-600" : "border-gray-700 focus:border-white"}
        ${sizes[size]}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      {...props}
    />
  );
};

export default Input;
