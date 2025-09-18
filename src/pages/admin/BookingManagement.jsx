import React, { useState, useEffect } from "react";
import { Card, Button, Select, Input, Modal } from "../../components/common";
import { allBookings } from "../../data/mockData";

const BookingManagement = () => {
  const [bookings, setBookings] = useState(allBookings);
  const [loading, setLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBookings = bookings.filter((booking) => {
    const matchesStatus =
      filterStatus === "all" || booking.status === filterStatus;
    const matchesSearch =
      booking.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = (bookingId, newStatus) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      )
    );
  };

  const handleDeleteBooking = (bookingId) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      setBookings(bookings.filter((booking) => booking.id !== bookingId));
    }
  };

  const openBookingDetails = (booking) => {
    setSelectedBooking(booking);
    setIsModalOpen(true);
  };

  const statusOptions = [
    {
      value: "pending",
      label: "Pending",
      color: "border-yellow-600 text-yellow-600",
    },
    {
      value: "confirmed",
      label: "Confirmed",
      color: "border-green-600 text-green-600",
    },
    {
      value: "cancelled",
      label: "Cancelled",
      color: "border-red-600 text-red-600",
    },
    {
      value: "completed",
      label: "Completed",
      color: "border-blue-600 text-blue-600",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-black">Loading bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b-2 border-black pb-4">
        <h1 className="text-3xl font-bold text-black">Booking Management</h1>
        <p className="text-black mt-2">
          Manage client appointments and schedules
        </p>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Search Bookings
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by client name or service..."
              className="w-full px-3 py-2 border-2 border-black rounded-none focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border-2 border-black rounded-none focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            >
              <option value="all">All Statuses</option>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <Button variant="primary" className="w-full">
              Export Bookings
            </Button>
          </div>
        </div>
      </Card>

      {/* Bookings List */}
      <Card>
        <h2 className="text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
          All Bookings ({filteredBookings.length})
        </h2>

        {filteredBookings.length === 0 ? (
          <p className="text-black text-center py-8">No bookings found</p>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="border-2 border-black p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div>
                    <p className="font-semibold text-black">
                      {booking.clientName}
                    </p>
                    <p className="text-sm text-black">{booking.clientEmail}</p>
                    <p className="text-sm text-black">{booking.clientPhone}</p>
                  </div>

                  <div>
                    <p className="font-semibold text-black">
                      {booking.service}
                    </p>
                    <p className="text-sm text-black">
                      {new Date(booking.date).toLocaleDateString()} at{" "}
                      {booking.time}
                    </p>
                    <p className="text-sm text-black">
                      {booking.duration} minutes
                    </p>
                  </div>

                  <div>
                    <select
                      value={booking.status}
                      onChange={(e) =>
                        handleStatusChange(booking.id, e.target.value)
                      }
                      className={`px-2 py-1 border-2 rounded-none text-xs font-semibold ${
                        statusOptions.find(
                          (opt) => opt.value === booking.status
                        )?.color || "border-gray-600 text-gray-600"
                      }`}
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => openBookingDetails(booking)}
                    >
                      View
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteBooking(booking.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>

                {booking.notes && (
                  <div className="mt-3 pt-3 border-t-2 border-black">
                    <p className="text-sm text-black">
                      <strong>Notes:</strong> {booking.notes}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Booking Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Booking Details"
        size="lg"
      >
        {selectedBooking && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-black mb-2">
                  Client Information
                </h3>
                <div className="space-y-1 text-sm text-black">
                  <p>
                    <strong>Name:</strong> {selectedBooking.clientName}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedBooking.clientEmail}
                  </p>
                  <p>
                    <strong>Phone:</strong> {selectedBooking.clientPhone}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-black mb-2">
                  Appointment Details
                </h3>
                <div className="space-y-1 text-sm text-black">
                  <p>
                    <strong>Service:</strong> {selectedBooking.service}
                  </p>
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(selectedBooking.date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Time:</strong> {selectedBooking.time}
                  </p>
                  <p>
                    <strong>Duration:</strong> {selectedBooking.duration}{" "}
                    minutes
                  </p>
                  <p>
                    <strong>Status:</strong> {selectedBooking.status}
                  </p>
                </div>
              </div>
            </div>

            {selectedBooking.notes && (
              <div>
                <h3 className="font-semibold text-black mb-2">Notes</h3>
                <p className="text-sm text-black">{selectedBooking.notes}</p>
              </div>
            )}

            <div>
              <h3 className="font-semibold text-black mb-2">Booking History</h3>
              <p className="text-sm text-black">
                Created: {new Date(selectedBooking.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="flex justify-end space-x-2 pt-4 border-t-2 border-black">
              <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  // Handle edit booking
                  setIsModalOpen(false);
                }}
              >
                Edit Booking
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default BookingManagement;
