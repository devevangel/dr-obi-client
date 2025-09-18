import React from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "../../components/common";
import { aboutContent } from "../../data/mockData";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-black mb-6 border-b-2 border-black pb-4">
            {aboutContent.title}
          </h1>
          <p className="font-mono text-xl text-gray-600">
            {aboutContent.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Professional Photo */}
          <div className="order-2 lg:order-1">
            <Card className="text-center">
              <div className="w-full h-96 border-2 border-black overflow-hidden">
                {aboutContent.profileImage ? (
                  <img
                    className="w-full h-full object-cover"
                    src={aboutContent.profileImage}
                    alt="Dr. Obi"
                    onError={(e) => {
                      e.target.src =
                        "https://www.ucheck.co.uk/wp-content/uploads/mental-health-2313426_1280.png";
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-gray-300 border-2 border-black mx-auto mb-4 flex items-center justify-center">
                        <span className="text-4xl">👩‍⚕️</span>
                      </div>
                      <p className="font-mono font-bold text-black">Dr. Obi</p>
                      <p className="font-mono text-sm text-gray-600">
                        Professional Photo
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* About Content */}
          <div className="order-1 lg:order-2">
            <Card>
              <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
                Professional Qualifications
              </h2>
              <ul className="space-y-3 mb-8">
                {aboutContent.qualifications.map((qualification, index) => (
                  <li
                    key={index}
                    className="flex items-center font-mono text-black"
                  >
                    <span className="w-2 h-2 bg-black mr-3"></span>
                    {qualification}
                  </li>
                ))}
              </ul>

              <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
                Therapy Philosophy
              </h2>
              <p className="font-mono text-black leading-relaxed mb-6">
                {aboutContent.philosophy}
              </p>

              <h2 className="font-mono text-2xl font-bold text-black mb-6 border-b-2 border-black pb-2">
                Experience
              </h2>
              <p className="font-mono text-black leading-relaxed">
                {aboutContent.experience}
              </p>
            </Card>
          </div>
        </div>

        {/* Specializations */}
        <div className="mb-16">
          <h2 className="font-mono text-3xl font-bold text-black text-center mb-8 border-b-2 border-black pb-4">
            Areas of Specialization
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aboutContent.specializations.map((specialization, index) => (
              <Card key={index} className="text-center">
                <h3 className="font-mono text-lg font-bold text-black mb-3 border-b-2 border-black pb-2">
                  {specialization}
                </h3>
                <p className="font-mono text-sm text-gray-600">
                  Evidence-based treatment and support for{" "}
                  {specialization.toLowerCase()}.
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <h2 className="font-mono text-2xl font-bold text-black mb-4 border-b-2 border-black pb-2">
              Ready to Work Together?
            </h2>
            <p className="font-mono text-black mb-6">
              I'm here to support you on your journey to mental wellness. Let's
              discuss how I can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <Button variant="primary">Schedule Consultation</Button>
              </Link>
              <Link to="/contact">
                <Button variant="secondary">Contact Me</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
