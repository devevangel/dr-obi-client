import React, { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { pin } = useParams();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate authentication check
    setLoading(true);
    setTimeout(() => {
      if (pin && pin === "7777") {
        setIsAuthenticated(true);
        setError(null);
      } else {
        setError("Invalid PIN");
        setIsAuthenticated(false);
      }
      setLoading(false);
    }, 500);
  }, [pin]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-black">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6 border-2 border-black">
          <h1 className="text-2xl font-bold text-black mb-4">Access Denied</h1>
          <p className="text-black mb-4">
            Invalid PIN. Please check your credentials and try again.
          </p>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Error: {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 border-2 border-black text-black hover:bg-black hover:text-white transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
