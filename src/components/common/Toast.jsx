import React from "react";

const Toast = ({
  message,
  type = "info",
  isVisible,
  onClose,
  duration = 5000,
}) => {
  React.useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  const typeClasses = {
    success: "bg-green-50 border-green-500 text-green-800",
    error: "bg-red-50 border-red-500 text-red-800",
    warning: "bg-yellow-50 border-yellow-500 text-yellow-800",
    info: "bg-blue-50 border-blue-500 text-blue-800",
  };

  return (
    <div
      className={`fixed top-4 right-4 z-50 border-2 p-4 font-mono ${typeClasses[type]} max-w-sm`}
    >
      <div className="flex justify-between items-center">
        <span className="font-bold">{message}</span>
        <button
          onClick={onClose}
          className="ml-4 text-lg hover:bg-gray-200 px-1 py-0.5 transition-colors duration-200"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Toast;
