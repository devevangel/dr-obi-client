import React from "react";

const Select = ({
  label,
  options = [],
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  placeholder = "Select an option",
  className = "",
  ...props
}) => {
  const baseClasses =
    "w-full font-mono border-2 border-black px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors duration-200";

  const errorClasses = error ? "border-red-500" : "";
  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed bg-gray-100"
    : "bg-white";

  const classes = `${baseClasses} ${errorClasses} ${disabledClasses} ${className}`;

  return (
    <div className="w-full">
      {label && (
        <label className="block font-mono font-bold text-sm mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={classes}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="font-mono text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default Select;
