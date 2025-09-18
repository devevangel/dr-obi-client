import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Button, Input, Textarea } from "../../components/common";
import { contactInfo } from "../../data/mockData";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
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
    // TODO: Implement contact form submission
    console.log("Contact form submitted:", formData);
    alert("Message sent! We'll get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-black mb-6 border-b-2 border-black pb-4">
            Contact Us
          </h1>
          <p className="font-mono text-xl text-black max-w-3xl mx-auto">
            Get in touch with Dr. Obi's practice. We're here to answer your
            questions and help you take the first step towards better mental
            health.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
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
              />

              <Input
                label="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
              />

              <Textarea
                label="Message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                required
              />

              <div className="pt-4">
                <Button type="submit" variant="primary" className="w-full">
                  Send Message
                </Button>
              </div>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                Office Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="font-mono text-2xl mr-3 mt-1">📍</span>
                  <div>
                    <p className="font-mono font-bold text-black">Address</p>
                    <p className="font-mono text-black">
                      {contactInfo.address.street}
                      <br />
                      {contactInfo.address.city}, {contactInfo.address.postcode}
                    </p>
                  </div>
                </div>

                <div className="flex items-center">
                  <span className="font-mono text-2xl mr-3">📞</span>
                  <div>
                    <p className="font-mono font-bold text-black">Phone</p>
                    <p className="font-mono text-black">{contactInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <span className="font-mono text-2xl mr-3">✉️</span>
                  <div>
                    <p className="font-mono font-bold text-black">Email</p>
                    <p className="font-mono text-black">{contactInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <span className="font-mono text-2xl mr-3">💬</span>
                  <div>
                    <p className="font-mono font-bold text-black">WhatsApp</p>
                    <p className="font-mono text-black">
                      {contactInfo.whatsapp}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                Office Hours
              </h3>
              <div className="space-y-2 font-mono text-black">
                <div className="flex justify-between">
                  <span>Monday - Thursday:</span>
                  <span>{contactInfo.hours.monday}</span>
                </div>
                <div className="flex justify-between">
                  <span>Friday:</span>
                  <span>{contactInfo.hours.friday}</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>{contactInfo.hours.saturday}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>{contactInfo.hours.sunday}</span>
                </div>
              </div>
              <p className="font-mono text-sm text-black mt-4">
                Emergency appointments available upon request.
              </p>
            </Card>

            <Card>
              <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link to="/booking">
                  <Button variant="primary" className="w-full">
                    Book a Session
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="secondary" className="w-full">
                    View Services
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="secondary" className="w-full">
                    Learn About Dr. Obi
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>

        {/* Emergency Information */}
        <div className="mt-16">
          <Card className="max-w-4xl mx-auto text-center">
            <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
              Crisis Support
            </h3>
            <p className="font-mono text-black mb-4">
              If you're experiencing a mental health crisis, please contact
              emergency services or use these resources:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="border-2 border-black p-3">
                <p className="font-mono font-bold text-black">
                  National Suicide Prevention Lifeline
                </p>
                <p className="font-mono text-black">988</p>
              </div>
              <div className="border-2 border-black p-3">
                <p className="font-mono font-bold text-black">
                  Crisis Text Line
                </p>
                <p className="font-mono text-black">Text HOME to 741741</p>
              </div>
              <div className="border-2 border-black p-3">
                <p className="font-mono font-bold text-black">
                  Emergency Services
                </p>
                <p className="font-mono text-black">911</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;
