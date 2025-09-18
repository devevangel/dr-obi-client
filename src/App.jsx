import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ClientLayout, AdminLayout } from "./components/layout";
import ProtectedRoute from "./components/layout/ProtectedRoute";

// Client Pages
import Home from "./pages/client/Home";
import About from "./pages/client/About";
import Services from "./pages/client/Services";
import Booking from "./pages/client/Booking";
import Blog from "./pages/client/Blog";
import BlogPost from "./pages/client/BlogPost";
import Contact from "./pages/client/Contact";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ContentManagement from "./pages/admin/ContentManagement";
import BookingManagement from "./pages/admin/BookingManagement";
import AvailabilitySettings from "./pages/admin/AvailabilitySettings";
import AvailabilityManagement from "./pages/admin/AvailabilityManagement";
import ClientManagement from "./pages/admin/ClientManagement";
import SiteSettings from "./pages/admin/SiteSettings";
import BlogManagement from "./pages/admin/BlogManagement";
import TestimonialManagement from "./pages/admin/TestimonialManagement";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Toaster position="top-right" />
        <Routes>
          {/* Client Routes */}
          <Route
            path="/"
            element={
              <ClientLayout>
                <Home />
              </ClientLayout>
            }
          />
          <Route
            path="/about"
            element={
              <ClientLayout>
                <About />
              </ClientLayout>
            }
          />
          <Route
            path="/services"
            element={
              <ClientLayout>
                <Services />
              </ClientLayout>
            }
          />
          <Route
            path="/booking"
            element={
              <ClientLayout>
                <Booking />
              </ClientLayout>
            }
          />
          <Route
            path="/blog"
            element={
              <ClientLayout>
                <Blog />
              </ClientLayout>
            }
          />
          <Route
            path="/blog/:id"
            element={
              <ClientLayout>
                <BlogPost />
              </ClientLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <ClientLayout>
                <Contact />
              </ClientLayout>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/sudo/:pin/"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/dashboard"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/content"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <ContentManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/blog"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <BlogManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/bookings"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <BookingManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/availability"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AvailabilitySettings />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/availability-management"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <AvailabilityManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/clients"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <ClientManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/settings"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <SiteSettings />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/sudo/:pin/testimonials"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <TestimonialManagement />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
