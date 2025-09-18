import React, { useState } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import Input from "../common/Input";
import Button from "../common/Button";
import toast from "react-hot-toast";

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // For now, assume authenticated - will implement auth later

  const navigation = [
    { name: "Dashboard", path: "/sudo/7777/dashboard", icon: "📊" },
    { name: "Content Management", path: "/sudo/7777/content", icon: "📝" },
    { name: "Blog Management", path: "/sudo/7777/blog", icon: "📰" },
    { name: "Bookings", path: "/sudo/7777/bookings", icon: "📅" },
    { name: "Availability", path: "/sudo/7777/availability", icon: "⏰" },
    {
      name: "Availability Management",
      path: "/sudo/7777/availability-management",
      icon: "📋",
    },
    { name: "Testimonials", path: "/sudo/7777/testimonials", icon: "💬" },
    { name: "Clients", path: "/sudo/7777/clients", icon: "👥" },
    { name: "Settings", path: "/sudo/7777/settings", icon: "⚙️" },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    console.log("Logout clicked");
  };

  const handleLogin = () => {
    if (pin === "7777") {
      setIsAuthenticated(true);
      navigate("/sudo/7777/dashboard");
    } else {
      toast.error("Invalid pin");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-mono text-2xl font-bold text-black mb-4">
            Access Denied
          </h1>
          <p className="font-mono text-black mb-4">
            Please enter the admin pin to access the admin panel.
          </p>

          <Input
            className="font-mono text-black mb-4"
            type="text"
            placeholder="Enter admin pin"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />

          <Button className="font-mono text-black mb-4" onClick={handleLogin}>
            Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r-2 border-black transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b-2 border-black">
          <h1 className="font-mono text-lg font-bold text-black">
            Admin Panel
          </h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden font-mono p-1 border-2 border-black text-black hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="mt-4 px-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`
                flex items-center px-3 py-2 mb-1 text-sm font-mono font-bold border-2 transition-colors
                ${
                  isActive(item.path)
                    ? "bg-black text-white border-black"
                    : "text-black border-transparent hover:border-black hover:bg-gray-100"
                }
              `}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t-2 border-black">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-3 py-2 text-sm font-mono font-bold border-2 border-red-600 text-red-600 hover:bg-red-50 transition-colors"
          >
            <span className="mr-3">🚪</span>
            Logout
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="md:ml-64">
        {/* Top bar */}
        <div className="bg-white border-b-2 border-black h-16 flex items-center justify-between px-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden font-mono p-2 border-2 border-black text-black hover:bg-gray-100 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="font-mono text-sm text-black hover:text-gray-600 border-b border-transparent hover:border-black transition-colors"
            >
              ← Back to Website
            </Link>
          </div>
        </div>

        {/* Page content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;
