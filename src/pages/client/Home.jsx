import React from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "../../components/common";
import { services, testimonials, contentData } from "../../data/mockData";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          {/* Hero Image */}
          {contentData.homepage.heroImage && (
            <div className="mb-8">
              <div className="w-full h-64 md:h-96 border-2 border-black overflow-hidden mx-auto max-w-4xl">
                <img
                  className="w-full h-full object-cover"
                  src={contentData.homepage.heroImage}
                  alt="Mental Health and Wellness"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            </div>
          )}

          <h1 className="font-mono text-4xl md:text-6xl font-bold text-black mb-6 border-b-2 border-black pb-4">
            {contentData.homepage.heroTitle ||
              "Welcome to Dr. Obi's Therapy Practice"}
          </h1>
          <p className="font-mono text-xl text-black mb-8 max-w-3xl mx-auto">
            {contentData.homepage.heroSubtitle ||
              "Your journey to mental wellness starts here. Professional therapy services tailored to your needs."}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button variant="primary" size="large">
                Book a Session
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="secondary" size="large">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-16">
          <h2 className="font-mono text-3xl font-bold text-black text-center mb-8 border-b-2 border-black pb-4">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service) => (
              <Card key={service.id} className="text-center" hover>
                {/* Service Image */}
                <div className="w-full h-32 border-2 border-black overflow-hidden mb-4">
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

                <h3 className="font-mono text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
                  {service.name}
                </h3>
                <p className="font-mono text-gray-600 mb-4">
                  {service.description}
                </p>
                <div className="space-y-2">
                  <p className="font-mono font-bold text-black">
                    {service.price}
                  </p>
                  <p className="font-mono text-sm text-gray-500">
                    {service.duration}
                  </p>
                </div>
                <div className="mt-4">
                  <Button variant="secondary" size="small">
                    Learn More
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-16">
          <h2 className="font-mono text-3xl font-bold text-black text-center mb-8 border-b-2 border-black pb-4">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="text-center">
                {/* Client Image */}
                {testimonial.image && (
                  <div className="mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 object-cover border-2 border-black rounded-full mx-auto"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </div>
                )}

                <div className="mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="font-mono text-yellow-500">
                      ★
                    </span>
                  ))}
                </div>
                <p className="font-mono text-black italic mb-4">
                  "{testimonial.text}"
                </p>
                <p className="font-mono font-bold text-black">
                  - {testimonial.name}
                </p>
                <p className="font-mono text-sm text-gray-500 mt-1">
                  {testimonial.service}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <h2 className="font-mono text-2xl font-bold text-black mb-4 border-b-2 border-black pb-2">
              Ready to Start Your Journey?
            </h2>
            <p className="font-mono text-black mb-6">
              Take the first step towards better mental health. Contact us today
              to schedule your consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary">Contact Us</Button>
              </Link>
              <Link to="/booking">
                <Button variant="secondary">Book Now</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Home;
