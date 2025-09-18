import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Input,
  Modal,
  LoadingSpinner,
} from "../../components/common";
import { toast } from "react-hot-toast";
import { availabilityData } from "../../data/mockData";

const AvailabilitySettings = () => {
  const [selectedDay, setSelectedDay] = useState("monday");
  const [timeSlots, setTimeSlots] = useState([]);
  const [newSlot, setNewSlot] = useState({ start: "", end: "" });
  const [showAddModal, setShowAddModal] = useState(false);
  const [exceptions, setExceptions] = useState([]);
  const [newException, setNewException] = useState({ date: "", reason: "" });
  const [showExceptionModal, setShowExceptionModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const days = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  useEffect(() => {
    if (availabilityData && availabilityData[selectedDay]) {
      setTimeSlots(availabilityData[selectedDay] || []);
    }
  }, [selectedDay]);

  const handleAddTimeSlot = () => {
    if (newSlot.start && newSlot.end) {
      const updatedSlots = [...timeSlots, newSlot];
      setTimeSlots(updatedSlots);
      setNewSlot({ start: "", end: "" });
      setShowAddModal(false);
    }
  };

  const handleRemoveTimeSlot = (index) => {
    const updatedSlots = timeSlots.filter((_, i) => i !== index);
    setTimeSlots(updatedSlots);
  };

  const handleSaveAvailability = () => {
    // Simulate saving availability (in real app, this would make an API call)
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Availability updated successfully");
    }, 1000);
  };

  const handleAddException = () => {
    if (newException.date && newException.reason) {
      setExceptions([...exceptions, newException]);
      setNewException({ date: "", reason: "" });
      setShowExceptionModal(false);
    }
  };

  const handleRemoveException = (index) => {
    setExceptions(exceptions.filter((_, i) => i !== index));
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
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold border-2 border-black p-2">
          Availability Settings
        </h1>
        <Button onClick={handleSaveAvailability} variant="primary">
          Save Changes
        </Button>
      </div>

      {/* Day Selection */}
      <Card>
        <h2 className="text-lg font-semibold mb-4 border-b-2 border-black pb-2">
          Select Day
        </h2>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => (
            <Button
              key={day}
              variant={selectedDay === day ? "primary" : "outline"}
              onClick={() => setSelectedDay(day)}
              className="capitalize"
            >
              {day}
            </Button>
          ))}
        </div>
      </Card>

      {/* Time Slots */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold border-b-2 border-black pb-2">
            Time Slots for{" "}
            {selectedDay.charAt(0).toUpperCase() + selectedDay.slice(1)}
          </h2>
          <Button onClick={() => setShowAddModal(true)} variant="primary">
            Add Time Slot
          </Button>
        </div>

        <div className="space-y-2">
          {timeSlots.length === 0 ? (
            <p className="text-gray-600 p-4 border-2 border-dashed border-gray-300">
              No time slots available for this day
            </p>
          ) : (
            timeSlots.map((slot, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border-2 border-black"
              >
                <span className="font-medium">
                  {slot.start} - {slot.end}
                </span>
                <Button
                  onClick={() => handleRemoveTimeSlot(index)}
                  variant="danger"
                  size="sm"
                >
                  Remove
                </Button>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Exceptions */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold border-b-2 border-black pb-2">
            Availability Exceptions
          </h2>
          <Button onClick={() => setShowExceptionModal(true)} variant="primary">
            Add Exception
          </Button>
        </div>

        <div className="space-y-2">
          {exceptions.length === 0 ? (
            <p className="text-gray-600 p-4 border-2 border-dashed border-gray-300">
              No exceptions set
            </p>
          ) : (
            exceptions.map((exception, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border-2 border-black"
              >
                <div>
                  <span className="font-medium">{exception.date}</span>
                  <p className="text-sm text-gray-600">{exception.reason}</p>
                </div>
                <Button
                  onClick={() => handleRemoveException(index)}
                  variant="danger"
                  size="sm"
                >
                  Remove
                </Button>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Add Time Slot Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add Time Slot"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Start Time</label>
            <Input
              type="time"
              value={newSlot.start}
              onChange={(e) =>
                setNewSlot({ ...newSlot, start: e.target.value })
              }
              placeholder="09:00"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">End Time</label>
            <Input
              type="time"
              value={newSlot.end}
              onChange={(e) => setNewSlot({ ...newSlot, end: e.target.value })}
              placeholder="17:00"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={() => setShowAddModal(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleAddTimeSlot} variant="primary">
              Add Slot
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Exception Modal */}
      <Modal
        isOpen={showExceptionModal}
        onClose={() => setShowExceptionModal(false)}
        title="Add Availability Exception"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Date</label>
            <Input
              type="date"
              value={newException.date}
              onChange={(e) =>
                setNewException({ ...newException, date: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Reason</label>
            <Input
              value={newException.reason}
              onChange={(e) =>
                setNewException({ ...newException, reason: e.target.value })
              }
              placeholder="e.g., Vacation, Conference, Personal"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              onClick={() => setShowExceptionModal(false)}
              variant="outline"
            >
              Cancel
            </Button>
            <Button onClick={handleAddException} variant="primary">
              Add Exception
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AvailabilitySettings;
