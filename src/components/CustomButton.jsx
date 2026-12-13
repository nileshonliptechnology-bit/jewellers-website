import React from "react";
import colors from "../utils/colors";

const CustomButton = ({ children, onClick, type = "button", variant = "primary", className = "" }) => {
  
  const bgColor = variant === "primary" ? colors.primary : colors.secondary;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded text-white font-semibold ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      {children}
    </button>
  );
};

export default CustomButton;
