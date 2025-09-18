import React from "react";

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "medium",
  className = "",
}) => {
  if (!isOpen) return null;

  const sizes = {
    small: "max-w-md",
    medium: "max-w-lg",
    large: "max-w-2xl",
    xlarge: "max-w-4xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={`relative bg-white border-2 border-black ${sizes[size]} w-full mx-4 ${className}`}
      >
        {/* Header */}
        {title && (
          <div className="border-b-2 border-black p-4">
            <div className="flex justify-between items-center">
              <h2 className="font-mono font-bold text-xl">{title}</h2>
              <button
                onClick={onClose}
                className="font-mono text-2xl hover:bg-gray-100 px-2 py-1 transition-colors duration-200"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
