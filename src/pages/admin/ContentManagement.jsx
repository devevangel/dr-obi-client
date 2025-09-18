import React, { useState, useEffect } from "react";
import { Card, Button, Input, Textarea } from "../../components/common";
import { contentData, services } from "../../data/mockData";

const ContentManagement = () => {
  const [homepage, setHomepage] = useState(contentData.homepage);
  const [about, setAbout] = useState(contentData.about);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("homepage");
  const [formData, setFormData] = useState({});

  useEffect(() => {
    // Initialize form data based on active tab
    if (activeTab === "homepage" && homepage) {
      setFormData(homepage);
    } else if (activeTab === "about" && about) {
      setFormData(about);
    }
  }, [activeTab, homepage, about]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleArrayInputChange = (field, index, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) =>
        i === index
          ? { ...item, [Object.keys(item).find((key) => key !== "id")]: value }
          : item
      ),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (activeTab === "homepage") {
        setHomepage(formData);
      } else if (activeTab === "about") {
        setAbout(formData);
      }
      setLoading(false);
      alert("Content updated successfully!");
    }, 1000);
  };

  const tabs = [
    { id: "homepage", label: "Homepage", icon: "🏠" },
    { id: "about", label: "About Page", icon: "👤" },
    { id: "services", label: "Services", icon: "🛠️" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-black">Loading content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b-2 border-black pb-4">
        <h1 className="text-3xl font-bold text-black">Content Management</h1>
        <p className="text-black mt-2">Edit website content and information</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 border-b-2 border-black">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 border-2 border-b-0 font-semibold transition-colors ${
              activeTab === tab.id
                ? "bg-black text-white border-black"
                : "text-black border-transparent hover:border-black"
            }`}
          >
            <span className="mr-2">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Forms */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {activeTab === "homepage" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-black border-b-2 border-black pb-2">
                Homepage Content
              </h2>

              <Input
                label="Hero Title"
                name="heroTitle"
                value={formData.heroTitle || ""}
                onChange={handleInputChange}
                placeholder="Welcome to Dr. Obi's Therapy Practice"
              />

              <Textarea
                label="Hero Subtitle"
                name="heroSubtitle"
                value={formData.heroSubtitle || ""}
                onChange={handleInputChange}
                placeholder="Your journey to mental wellness starts here"
                rows={3}
              />

              <Input
                label="Hero Image URL"
                name="heroImage"
                value={formData.heroImage || ""}
                onChange={handleInputChange}
                placeholder="Enter hero image URL"
              />
              {formData.heroImage && (
                <div className="mt-2">
                  <img
                    src={formData.heroImage}
                    alt="Hero Preview"
                    className="w-64 h-32 object-cover border-2 border-black rounded"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Services
                </label>
                {formData.services?.map((service, index) => (
                  <div
                    key={service.id}
                    className="border-2 border-black p-4 mb-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Service Title"
                        value={service.title || ""}
                        onChange={(e) =>
                          handleArrayInputChange(
                            "services",
                            index,
                            e.target.value
                          )
                        }
                        placeholder="Service title"
                      />
                      <Textarea
                        label="Description"
                        value={service.description || ""}
                        onChange={(e) =>
                          handleArrayInputChange(
                            "services",
                            index,
                            e.target.value
                          )
                        }
                        placeholder="Service description"
                        rows={2}
                      />
                    </div>
                    <div className="mt-4">
                      <Input
                        label="Service Image URL"
                        value={service.image || ""}
                        onChange={(e) =>
                          handleArrayInputChange(
                            "services",
                            index,
                            e.target.value
                          )
                        }
                        placeholder="Enter service image URL"
                      />
                      {service.image && (
                        <div className="mt-2">
                          <img
                            src={service.image}
                            alt="Service Preview"
                            className="w-32 h-20 object-cover border-2 border-black rounded"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Testimonials
                </label>
                {formData.testimonials?.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="border-2 border-black p-4 mb-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Textarea
                        label="Testimonial Text"
                        value={testimonial.text || ""}
                        onChange={(e) =>
                          handleArrayInputChange(
                            "testimonials",
                            index,
                            e.target.value
                          )
                        }
                        placeholder="Client testimonial"
                        rows={3}
                      />
                      <Input
                        label="Author"
                        value={testimonial.author || ""}
                        onChange={(e) =>
                          handleArrayInputChange(
                            "testimonials",
                            index,
                            e.target.value
                          )
                        }
                        placeholder="Client name"
                      />
                    </div>
                    <div className="mt-4">
                      <Input
                        label="Client Image URL"
                        value={testimonial.image || ""}
                        onChange={(e) =>
                          handleArrayInputChange(
                            "testimonials",
                            index,
                            e.target.value
                          )
                        }
                        placeholder="Enter client image URL"
                      />
                      {testimonial.image && (
                        <div className="mt-2">
                          <img
                            src={testimonial.image}
                            alt="Client Preview"
                            className="w-20 h-20 object-cover border-2 border-black rounded-full"
                            onError={(e) => {
                              e.target.style.display = "none";
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "about" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-black border-b-2 border-black pb-2">
                About Page Content
              </h2>

              <Input
                label="Page Title"
                name="title"
                value={formData.title || ""}
                onChange={handleInputChange}
                placeholder="About Dr. Obi"
              />

              <Input
                label="Profile Image URL"
                name="profileImage"
                value={formData.profileImage || ""}
                onChange={handleInputChange}
                placeholder="Enter profile image URL"
              />
              {formData.profileImage && (
                <div className="mt-2">
                  <img
                    src={formData.profileImage}
                    alt="Profile Preview"
                    className="w-32 h-32 object-cover border-2 border-black rounded-full"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Qualifications
                </label>
                {formData.qualifications?.map((qualification, index) => (
                  <Input
                    key={index}
                    value={qualification}
                    onChange={(e) => {
                      const newQualifications = [...formData.qualifications];
                      newQualifications[index] = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        qualifications: newQualifications,
                      }));
                    }}
                    placeholder="Professional qualification"
                  />
                ))}
              </div>

              <Textarea
                label="Therapy Philosophy"
                name="philosophy"
                value={formData.philosophy || ""}
                onChange={handleInputChange}
                placeholder="Your therapy philosophy and approach"
                rows={6}
              />
            </div>
          )}

          {activeTab === "services" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-black border-b-2 border-black pb-2">
                Services Management
              </h2>

              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.id} className="border-2 border-black p-4">
                    <div className="flex items-start space-x-4 mb-3">
                      {service.image && (
                        <img
                          src={service.image}
                          alt={service.name}
                          className="w-20 h-20 object-cover border-2 border-black rounded"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      )}
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-black mb-2">
                          {service.name}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-black mb-1">
                              <strong>Duration:</strong> {service.duration}
                            </p>
                            <p className="text-sm text-black mb-1">
                              <strong>Price:</strong> {service.price}
                            </p>
                            <p className="text-sm text-black mb-1">
                              <strong>Category:</strong> {service.category}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-black">
                              {service.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <Button variant="secondary" size="sm">
                        Edit
                      </Button>
                      <Button variant="danger" size="sm">
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-2 border-dashed border-black p-6 text-center">
                <h3 className="text-lg font-semibold text-black mb-2">
                  Add New Service
                </h3>
                <p className="text-black mb-4">Create a new service offering</p>
                <Button variant="primary">Add Service</Button>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-4 pt-6 border-t-2 border-black">
            <Button type="button" variant="secondary">
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ContentManagement;
