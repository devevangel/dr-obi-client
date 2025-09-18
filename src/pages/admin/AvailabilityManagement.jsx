import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Input,
  Modal,
  LoadingSpinner,
  Select,
} from "../../components/common";
import { toast } from "react-hot-toast";
import { availabilityDataStructured } from "../../data/mockData";

const AvailabilityManagement = () => {
  const [availability, setAvailability] = useState(availabilityDataStructured);
  const [loading, setLoading] = useState(false);
  const [showAddSlotModal, setShowAddSlotModal] = useState(false);
  const [showOverrideModal, setShowOverrideModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [newTimeSlot, setNewTimeSlot] = useState({
    startTime: "",
    endTime: "",
    isAvailable: true,
    maxBookings: 1,
    sessionType: "both",
    notes: "",
  });
  const [newOverride, setNewOverride] = useState({
    date: "",
    isAvailable: false,
    reason: "",
    timeSlots: [],
  });

  const daysOfWeek = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  const handleAddTimeSlot = (dayOfWeek) => {
    setSelectedDay(dayOfWeek);
    setNewTimeSlot({
      startTime: "",
      endTime: "",
      isAvailable: true,
      maxBookings: 1,
      sessionType: "both",
      notes: "",
    });
    setShowAddSlotModal(true);
  };

  const handleSaveTimeSlot = () => {
    if (!newTimeSlot.startTime || !newTimeSlot.endTime) {
      toast.error("Please enter both start and end times");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setAvailability(
        availability.map((day) =>
          day.dayOfWeek === selectedDay
            ? {
                ...day,
                timeSlots: [...day.timeSlots, { ...newTimeSlot }],
                updatedAt: new Date().toISOString(),
              }
            : day
        )
      );
      setLoading(false);
      toast.success("Time slot added successfully");
      setShowAddSlotModal(false);
      setSelectedDay(null);
    }, 1000);
  };

  const handleRemoveTimeSlot = (dayOfWeek, slotIndex) => {
    if (window.confirm("Are you sure you want to remove this time slot?")) {
      setLoading(true);
      setTimeout(() => {
        setAvailability(
          availability.map((day) =>
            day.dayOfWeek === dayOfWeek
              ? {
                  ...day,
                  timeSlots: day.timeSlots.filter(
                    (_, index) => index !== slotIndex
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : day
          )
        );
        setLoading(false);
        toast.success("Time slot removed successfully");
      }, 1000);
    }
  };

  const handleToggleDayAvailability = (dayOfWeek) => {
    setLoading(true);
    setTimeout(() => {
      setAvailability(
        availability.map((day) =>
          day.dayOfWeek === dayOfWeek
            ? {
                ...day,
                isAvailable: !day.isAvailable,
                updatedAt: new Date().toISOString(),
              }
            : day
        )
      );
      setLoading(false);
      toast.success(
        `${dayOfWeek} availability ${
          !availability.find((d) => d.dayOfWeek === dayOfWeek).isAvailable
            ? "enabled"
            : "disabled"
        }`
      );
    }, 1000);
  };

  const handleUpdateTimeSlot = (dayOfWeek, slotIndex, updatedSlot) => {
    setLoading(true);
    setTimeout(() => {
      setAvailability(
        availability.map((day) =>
          day.dayOfWeek === dayOfWeek
            ? {
                ...day,
                timeSlots: day.timeSlots.map((slot, index) =>
                  index === slotIndex ? { ...slot, ...updatedSlot } : slot
                ),
                updatedAt: new Date().toISOString(),
              }
            : day
        )
      );
      setLoading(false);
      toast.success("Time slot updated successfully");
    }, 1000);
  };

  const handleAddDateOverride = () => {
    if (!newOverride.date || !newOverride.reason) {
      toast.error("Please enter date and reason");
      return;
    }

    const dayOfWeek = new Date(newOverride.date)
      .toLocaleDateString("en-US", {
        weekday: "long",
      })
      .toLowerCase();

    setLoading(true);
    setTimeout(() => {
      setAvailability(
        availability.map((day) =>
          day.dayOfWeek === dayOfWeek
            ? {
                ...day,
                dateOverrides: [
                  ...day.dateOverrides,
                  {
                    date: new Date(newOverride.date),
                    isAvailable: newOverride.isAvailable,
                    reason: newOverride.reason,
                    timeSlots: newOverride.timeSlots,
                  },
                ],
                updatedAt: new Date().toISOString(),
              }
            : day
        )
      );
      setLoading(false);
      toast.success("Date override added successfully");
      setShowOverrideModal(false);
      setNewOverride({
        date: "",
        isAvailable: false,
        reason: "",
        timeSlots: [],
      });
    }, 1000);
  };

  const formatTime = (time) => {
    return time || "Not set";
  };

  const getDayDisplayName = (day) => {
    return day.charAt(0).toUpperCase() + day.slice(1);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold border-2 border-black p-2">
          Availability Management
        </h1>
        <Button onClick={() => setShowOverrideModal(true)} variant="primary">
          Add Date Override
        </Button>
      </div>

      {/* Weekly Schedule */}
      <Card>
        <h2 className="text-lg font-semibold mb-4 border-b-2 border-black pb-2">
          Weekly Schedule
        </h2>
        <div className="space-y-4">
          {availability.map((day) => (
            <div key={day.dayOfWeek} className="p-4 border-2 border-black">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold">
                    {getDayDisplayName(day.dayOfWeek)}
                  </h3>
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      day.isAvailable
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {day.isAvailable ? "Available" : "Unavailable"}
                  </span>
                  <span className="text-sm text-gray-500">
                    {day.timeSlots.length} time slots
                  </span>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleToggleDayAvailability(day.dayOfWeek)}
                    variant={day.isAvailable ? "danger" : "primary"}
                    size="sm"
                  >
                    {day.isAvailable ? "Disable" : "Enable"}
                  </Button>
                  <Button
                    onClick={() => handleAddTimeSlot(day.dayOfWeek)}
                    variant="outline"
                    size="sm"
                  >
                    Add Slot
                  </Button>
                </div>
              </div>

              {day.timeSlots.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {day.timeSlots.map((slot, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 border border-gray-200 rounded"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">
                          {slot.startTime} - {slot.endTime}
                        </span>
                        <div className="flex space-x-1">
                          <button
                            onClick={() =>
                              handleUpdateTimeSlot(day.dayOfWeek, index, {
                                isAvailable: !slot.isAvailable,
                              })
                            }
                            className={`w-3 h-3 rounded-full ${
                              slot.isAvailable ? "bg-green-500" : "bg-red-500"
                            }`}
                            title={
                              slot.isAvailable ? "Available" : "Unavailable"
                            }
                          />
                          <button
                            onClick={() =>
                              handleRemoveTimeSlot(day.dayOfWeek, index)
                            }
                            className="text-red-500 hover:text-red-700"
                            title="Remove slot"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Max Bookings: {slot.maxBookings}</p>
                        <p>Type: {slot.sessionType}</p>
                        {slot.notes && <p>Notes: {slot.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No time slots configured</p>
              )}

              {day.dateOverrides.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-medium text-black mb-2">
                    Date Overrides:
                  </h4>
                  <div className="space-y-2">
                    {day.dateOverrides.map((override, index) => (
                      <div
                        key={index}
                        className="p-2 bg-yellow-50 border border-yellow-200 rounded text-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span>
                            {new Date(override.date).toLocaleDateString()} -{" "}
                            {override.reason}
                          </span>
                          <span
                            className={`px-2 py-1 text-xs rounded ${
                              override.isAvailable
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {override.isAvailable ? "Available" : "Unavailable"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Add Time Slot Modal */}
      <Modal
        isOpen={showAddSlotModal}
        onClose={() => setShowAddSlotModal(false)}
        title={`Add Time Slot - ${
          selectedDay ? getDayDisplayName(selectedDay) : ""
        }`}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Time"
              type="time"
              value={newTimeSlot.startTime}
              onChange={(e) =>
                setNewTimeSlot({ ...newTimeSlot, startTime: e.target.value })
              }
              required
            />
            <Input
              label="End Time"
              type="time"
              value={newTimeSlot.endTime}
              onChange={(e) =>
                setNewTimeSlot({ ...newTimeSlot, endTime: e.target.value })
              }
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Max Bookings
              </label>
              <Input
                type="number"
                min="1"
                value={newTimeSlot.maxBookings}
                onChange={(e) =>
                  setNewTimeSlot({
                    ...newTimeSlot,
                    maxBookings: parseInt(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Session Type
              </label>
              <Select
                value={newTimeSlot.sessionType}
                onChange={(e) =>
                  setNewTimeSlot({
                    ...newTimeSlot,
                    sessionType: e.target.value,
                  })
                }
              >
                <option value="both">Both Online & In-Person</option>
                <option value="online">Online Only</option>
                <option value="in_person">In-Person Only</option>
              </Select>
            </div>
          </div>
          <Input
            label="Notes (Optional)"
            value={newTimeSlot.notes}
            onChange={(e) =>
              setNewTimeSlot({ ...newTimeSlot, notes: e.target.value })
            }
            placeholder="Any additional notes for this time slot"
          />
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={newTimeSlot.isAvailable}
              onChange={(e) =>
                setNewTimeSlot({
                  ...newTimeSlot,
                  isAvailable: e.target.checked,
                })
              }
              className="w-4 h-4 mr-2"
            />
            <label className="text-sm font-medium">Available for booking</label>
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              onClick={() => setShowAddSlotModal(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button onClick={handleSaveTimeSlot} variant="primary">
              Add Time Slot
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Date Override Modal */}
      <Modal
        isOpen={showOverrideModal}
        onClose={() => setShowOverrideModal(false)}
        title="Add Date Override"
      >
        <div className="space-y-4">
          <Input
            label="Date"
            type="date"
            value={newOverride.date}
            onChange={(e) =>
              setNewOverride({ ...newOverride, date: e.target.value })
            }
            required
          />
          <Input
            label="Reason"
            value={newOverride.reason}
            onChange={(e) =>
              setNewOverride({ ...newOverride, reason: e.target.value })
            }
            placeholder="e.g., Holiday, Personal time, etc."
            required
          />
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={newOverride.isAvailable}
              onChange={(e) =>
                setNewOverride({
                  ...newOverride,
                  isAvailable: e.target.checked,
                })
              }
              className="w-4 h-4 mr-2"
            />
            <label className="text-sm font-medium">
              Available on this date
            </label>
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              onClick={() => setShowOverrideModal(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button onClick={handleAddDateOverride} variant="primary">
              Add Override
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AvailabilityManagement;
