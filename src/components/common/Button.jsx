import React from "react";

const Button = ({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  onClick,
  type = "button",
  className = "",
  ...props
}) => {
  const baseClasses =
    "font-mono font-bold border-2 border-black transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-400";

  const variants = {
    primary: "bg-white text-black hover:bg-gray-100",
    secondary: "bg-gray-100 text-black hover:bg-gray-200",
    danger: "bg-white text-red-600 border-red-600 hover:bg-red-50",
    success: "bg-white text-green-600 border-green-600 hover:bg-green-50",
  };

  const sizes = {
    small: "px-3 py-1 text-sm",
    medium: "px-4 py-2 text-base",
    large: "px-6 py-3 text-lg",
  };

  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed"
    : "cursor-pointer";

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`;

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
