import React from "react";
import { Link } from "react-router-dom";
import { contactInfo } from "../../data/mockData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: [
      { name: "Psychotherapy", path: "/services" },
      { name: "Clinical Supervision", path: "/services" },
      { name: "Group Therapy", path: "/services" },
      { name: "Workshops", path: "/services" },
    ],
    Resources: [
      { name: "Blog", path: "/blog" },
      { name: "About", path: "/about" },
      { name: "Contact", path: "/contact" },
      { name: "Book Session", path: "/booking" },
    ],
  };

  return (
    <footer className="bg-white border-t-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Practice Info */}
          <div>
            <h3 className="font-mono font-bold text-xl mb-4">
              Dr. Obi's Practice
            </h3>
            <p className="font-mono text-gray-600 mb-4">
              Professional therapy services in London. Licensed clinical
              psychologist specializing in anxiety, trauma, and clinical
              supervision.
            </p>
            <div className="space-y-2">
              <p className="font-mono text-sm">
                <span className="font-bold">Phone:</span> {contactInfo.phone}
              </p>
              <p className="font-mono text-sm">
                <span className="font-bold">Email:</span> {contactInfo.email}
              </p>
              <p className="font-mono text-sm">
                <span className="font-bold">Address:</span>{" "}
                {contactInfo.address.street}, {contactInfo.address.city}{" "}
                {contactInfo.address.postcode}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono font-bold text-xl mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="font-mono font-bold text-sm mb-2">
                    {category}
                  </h4>
                  <ul className="space-y-1">
                    {links.map((link) => (
                      <li key={link.name}>
                        <Link
                          to={link.path}
                          className="font-mono text-sm text-gray-600 hover:text-black transition-colors duration-200"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="font-mono font-bold text-xl mb-4">
              Contact & Hours
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-mono font-bold text-sm mb-2">
                  Office Hours
                </h4>
                <div className="space-y-1 text-sm">
                  <p className="font-mono">
                    Mon-Thu: {contactInfo.hours.monday}
                  </p>
                  <p className="font-mono">Fri: {contactInfo.hours.friday}</p>
                  <p className="font-mono">Sat: {contactInfo.hours.saturday}</p>
                  <p className="font-mono">Sun: {contactInfo.hours.sunday}</p>
                </div>
              </div>

              <div>
                <h4 className="font-mono font-bold text-sm mb-2">Emergency</h4>
                <p className="font-mono text-sm text-gray-600">
                  For mental health emergencies, please contact:
                </p>
                <p className="font-mono text-sm">
                  <span className="font-bold">Samaritans:</span> 116 123
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-black mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-mono text-sm text-gray-600">
              © {currentYear} Dr. Obi's Therapy Practice. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link
                to="/privacy"
                className="font-mono text-sm text-gray-600 hover:text-black transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="font-mono text-sm text-gray-600 hover:text-black transition-colors duration-200"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
