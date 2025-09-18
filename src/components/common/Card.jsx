import React from "react";

const Card = ({
  children,
  className = "",
  padding = "medium",
  hover = false,
  ...props
}) => {
  const baseClasses = "bg-white border-2 border-black";

  const paddingClasses = {
    none: "",
    small: "p-2",
    medium: "p-4",
    large: "p-6",
  };

  const hoverClasses = hover
    ? "hover:shadow-lg transition-shadow duration-200"
    : "";

  const classes = `${baseClasses} ${paddingClasses[padding]} ${hoverClasses} ${className}`;

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
