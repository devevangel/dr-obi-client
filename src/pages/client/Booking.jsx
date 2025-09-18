import React from "react";
import { useState } from "react";
import { Card, Button, Select, Input } from "../../components/common";
import { services, availabilitySlots, contactInfo } from "../../data/mockData";

const Booking = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement booking submission
    console.log("Booking submitted:", {
      selectedService,
      selectedDate,
      selectedTime,
      formData,
    });
    alert("Booking request submitted! We'll contact you to confirm.");
  };

  const serviceOptions = services.map((service) => ({
    value: service.id,
    label: `${service.name} - ${service.price}`,
  }));

  const timeSlots = selectedDate
    ? availabilitySlots.find((day) => day.day === selectedDate)?.slots || []
    : [];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-black mb-6 border-b-2 border-black pb-4">
            Book a Session
          </h1>
          <p className="font-mono text-xl text-black max-w-2xl mx-auto">
            Schedule your therapy session with Dr. Obi. Select your preferred
            date, time, and service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Form */}
          <Card>
            <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
              Schedule Your Appointment
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Select
                label="Select Service"
                options={serviceOptions}
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                required
              />

              <Select
                label="Select Day"
                options={availabilitySlots.map((day) => ({
                  value: day.day,
                  label: day.day,
                }))}
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSelectedTime(""); // Reset time when date changes
                }}
                required
              />

              {timeSlots.length > 0 && (
                <Select
                  label="Select Time"
                  options={timeSlots.map((time) => ({
                    value: time,
                    label: time,
                  }))}
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  required
                />
              )}

              <Input
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />

              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <Input
                label="Phone Number"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />

              <div className="pt-4">
                <Button type="submit" variant="primary" className="w-full">
                  Request Booking
                </Button>
              </div>
            </form>
          </Card>

          {/* Booking Information */}
          <div className="space-y-6">
            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                What to Expect
              </h3>
              <ul className="space-y-3 font-mono text-black">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-black mr-3 mt-2"></span>
                  <span>We'll confirm your appointment within 24 hours</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-black mr-3 mt-2"></span>
                  <span>
                    You'll receive a reminder 24 hours before your session
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-black mr-3 mt-2"></span>
                  <span>
                    Please arrive 10 minutes early for your first session
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-black mr-3 mt-2"></span>
                  <span>Bring a valid ID and insurance card if applicable</span>
                </li>
              </ul>
            </Card>

            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                Cancellation Policy
              </h3>
              <p className="font-mono text-black mb-3">
                We understand that sometimes you need to reschedule. Please
                provide at least 24 hours notice for cancellations.
              </p>
              <ul className="space-y-2 font-mono text-black text-sm">
                <li>• 24+ hours notice: No charge</li>
                <li>• Less than 24 hours: 50% of session fee</li>
                <li>• No-show: Full session fee</li>
              </ul>
            </Card>

            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                Contact Information
              </h3>
              <div className="space-y-2 font-mono text-black">
                <p>
                  <span className="font-bold">Phone:</span> {contactInfo.phone}
                </p>
                <p>
                  <span className="font-bold">Email:</span> {contactInfo.email}
                </p>
                <p>
                  <span className="font-bold">Address:</span>{" "}
                  {contactInfo.address.street}, {contactInfo.address.city}{" "}
                  {contactInfo.address.postcode}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
