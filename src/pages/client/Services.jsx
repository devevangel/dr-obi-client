import React from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "../../components/common";
import { services } from "../../data/mockData";

const Services = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-black mb-6 border-b-2 border-black pb-4">
            Our Services
          </h1>
          <p className="font-mono text-xl text-black max-w-3xl mx-auto">
            Professional therapy services designed to support your mental health
            and personal growth journey.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service) => (
            <Card key={service.id} className="h-full">
              <div className="h-full flex flex-col">
                {/* Service Image */}
                <div className="w-full h-48 border-2 border-black overflow-hidden mb-4">
                  {service.image ? (
                    <img
                      className="w-full h-full object-cover"
                      src={service.image}
                      alt={service.name}
                      onError={(e) => {
                        e.target.src =
                          "https://www.ucheck.co.uk/wp-content/uploads/mental-health-2313426_1280.png";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <img
                        className="w-full h-full object-cover"
                        src="https://www.ucheck.co.uk/wp-content/uploads/mental-health-2313426_1280.png"
                        alt="mental health"
                      />
                    </div>
                  )}
                </div>

                <h3 className="font-mono text-2xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                  {service.name}
                </h3>
                <p className="font-mono text-black mb-6 flex-grow">
                  {service.description}
                </p>
                <div className="border-t-2 border-black pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-black font-bold">
                      Duration:
                    </span>
                    <span className="font-mono text-black">
                      {service.duration}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-black font-bold">
                      Price:
                    </span>
                    <span className="font-mono text-black font-bold">
                      {service.price}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-black font-bold">
                      Category:
                    </span>
                    <span className="font-mono text-gray-600">
                      {service.category}
                    </span>
                  </div>
                  <Link to="/booking" className="block w-full">
                    <Button variant="primary" className="w-full">
                      Book Session
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="mb-16">
          <h2 className="font-mono text-3xl font-bold text-black text-center mb-8 border-b-2 border-black pb-4">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto mb-4 text-2xl font-mono font-bold">
                1
              </div>
              <h3 className="font-mono text-xl font-bold text-black mb-3 border-b-2 border-black pb-2">
                Initial Consultation
              </h3>
              <p className="font-mono text-black">
                We'll discuss your needs, goals, and determine the best approach
                for your therapy journey.
              </p>
            </Card>
            <Card className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto mb-4 text-2xl font-mono font-bold">
                2
              </div>
              <h3 className="font-mono text-xl font-bold text-black mb-3 border-b-2 border-black pb-2">
                Treatment Planning
              </h3>
              <p className="font-mono text-black">
                Together, we'll create a personalized treatment plan tailored to
                your specific needs and goals.
              </p>
            </Card>
            <Card className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto mb-4 text-2xl font-mono font-bold">
                3
              </div>
              <h3 className="font-mono text-xl font-bold text-black mb-3 border-b-2 border-black pb-2">
                Ongoing Support
              </h3>
              <p className="font-mono text-black">
                Regular sessions with continuous support and adjustment of
                treatment as you progress.
              </p>
            </Card>
          </div>
        </div>

        {/* Insurance & Payment */}
        <div className="mb-16">
          <Card className="max-w-4xl mx-auto">
            <h2 className="font-mono text-2xl font-bold text-black text-center mb-6 border-b-2 border-black pb-2">
              Insurance & Payment Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-mono text-lg font-bold text-black mb-3 border-b-2 border-black pb-1">
                  Accepted Insurance
                </h3>
                <ul className="space-y-2 font-mono text-black">
                  <li>• Blue Cross Blue Shield</li>
                  <li>• Aetna</li>
                  <li>• Cigna</li>
                  <li>• UnitedHealthcare</li>
                  <li>• Kaiser Permanente</li>
                </ul>
                <p className="font-mono text-sm text-black mt-3">
                  Please contact us to verify your specific insurance coverage.
                </p>
              </div>
              <div>
                <h3 className="font-mono text-lg font-bold text-black mb-3 border-b-2 border-black pb-1">
                  Payment Options
                </h3>
                <ul className="space-y-2 font-mono text-black">
                  <li>• Credit/Debit Cards</li>
                  <li>• Health Savings Account (HSA)</li>
                  <li>• Flexible Spending Account (FSA)</li>
                  <li>• Cash/Check</li>
                  <li>• Sliding Scale Available</li>
                </ul>
                <p className="font-mono text-sm text-black mt-3">
                  Payment is due at the time of service unless other
                  arrangements are made.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <h2 className="font-mono text-2xl font-bold text-black mb-4 border-b-2 border-black pb-2">
              Ready to Get Started?
            </h2>
            <p className="font-mono text-black mb-6">
              Take the first step towards better mental health. Contact us today
              to schedule your consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button variant="primary">Book Consultation</Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary">Ask Questions</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Services;
