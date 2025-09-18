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
import { testimonialsStructured } from "../../data/mockData";

const TestimonialManagement = () => {
  const [testimonials, setTestimonials] = useState(testimonialsStructured);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [newTestimonial, setNewTestimonial] = useState({
    clientName: "",
    testimonial: "",
    rating: 5,
    serviceName: "",
    category: "therapy",
    isActive: true,
    isFeatured: false,
    showClientName: true,
    showService: true,
    showDate: false,
  });

  const filteredTestimonials = testimonials.filter((testimonial) => {
    const matchesSearch =
      testimonial.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      testimonial.testimonial
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      testimonial.serviceName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && testimonial.isActive) ||
      (filterStatus === "inactive" && !testimonial.isActive) ||
      (filterStatus === "featured" && testimonial.isFeatured) ||
      (filterStatus === "verified" && testimonial.isVerified);

    return matchesSearch && matchesStatus;
  });

  const handleAddTestimonial = () => {
    const testimonialData = {
      ...newTestimonial,
      _id: `testimonial_${Date.now()}`,
      clientInitials: newTestimonial.clientName
        .split(" ")
        .map((name) => name.charAt(0).toUpperCase())
        .join("")
        .substring(0, 3),
      isVerified: false,
      displayOrder: testimonials.length + 1,
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setLoading(true);
    setTimeout(() => {
      setTestimonials([testimonialData, ...testimonials]);
      setLoading(false);
      toast.success("Testimonial added successfully");
      setShowAddModal(false);
      setNewTestimonial({
        clientName: "",
        testimonial: "",
        rating: 5,
        serviceName: "",
        category: "therapy",
        isActive: true,
        isFeatured: false,
        showClientName: true,
        showService: true,
        showDate: false,
      });
    }, 1000);
  };

  const handleEditTestimonial = (testimonial) => {
    setSelectedTestimonial(testimonial);
    setShowEditModal(true);
  };

  const handleUpdateTestimonial = () => {
    setLoading(true);
    setTimeout(() => {
      setTestimonials(
        testimonials.map((testimonial) =>
          testimonial._id === selectedTestimonial._id
            ? { ...selectedTestimonial, updatedAt: new Date().toISOString() }
            : testimonial
        )
      );
      setLoading(false);
      toast.success("Testimonial updated successfully");
      setShowEditModal(false);
      setSelectedTestimonial(null);
    }, 1000);
  };

  const handleDeleteTestimonial = (testimonialId) => {
    if (window.confirm("Are you sure you want to delete this testimonial?")) {
      setLoading(true);
      setTimeout(() => {
        setTestimonials(testimonials.filter((t) => t._id !== testimonialId));
        setLoading(false);
        toast.success("Testimonial deleted successfully");
      }, 1000);
    }
  };

  const handleToggleStatus = (testimonialId, field) => {
    setTestimonials(
      testimonials.map((testimonial) =>
        testimonial._id === testimonialId
          ? { ...testimonial, [field]: !testimonial[field] }
          : testimonial
      )
    );
  };

  const handleVerifyTestimonial = (testimonialId) => {
    setTestimonials(
      testimonials.map((testimonial) =>
        testimonial._id === testimonialId
          ? {
              ...testimonial,
              isVerified: true,
              verifiedAt: new Date().toISOString(),
            }
          : testimonial
      )
    );
    toast.success("Testimonial verified successfully");
  };

  const getStatusColor = (testimonial) => {
    if (!testimonial.isActive) return "bg-gray-100 text-gray-800";
    if (testimonial.isFeatured) return "bg-blue-100 text-blue-800";
    if (testimonial.isVerified) return "bg-green-100 text-green-800";
    return "bg-yellow-100 text-yellow-800";
  };

  const getStatusText = (testimonial) => {
    if (!testimonial.isActive) return "Inactive";
    if (testimonial.isFeatured) return "Featured";
    if (testimonial.isVerified) return "Verified";
    return "Pending";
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
          Testimonial Management
        </h1>
        <Button onClick={() => setShowAddModal(true)} variant="primary">
          Add New Testimonial
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Search Testimonials
            </label>
            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by client name, testimonial, or service..."
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Filter by Status
            </label>
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="featured">Featured</option>
              <option value="verified">Verified</option>
            </Select>
          </div>
          <div className="flex items-end">
            <Button variant="secondary" className="w-full">
              Export Testimonials
            </Button>
          </div>
        </div>
      </Card>

      {/* Testimonials List */}
      <Card>
        <h2 className="text-lg font-semibold mb-4 border-b-2 border-black pb-2">
          All Testimonials ({filteredTestimonials.length})
        </h2>

        {filteredTestimonials.length === 0 ? (
          <p className="text-gray-600 p-8 text-center border-2 border-dashed border-gray-300">
            No testimonials found
          </p>
        ) : (
          <div className="space-y-4">
            {filteredTestimonials.map((testimonial) => (
              <div key={testimonial._id} className="p-4 border-2 border-black">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-lg">
                        {testimonial.clientName}
                      </h3>
                      <span
                        className={`px-2 py-1 text-xs rounded ${getStatusColor(
                          testimonial
                        )}`}
                      >
                        {getStatusText(testimonial)}
                      </span>
                      {testimonial.isVerified && (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 mb-2 line-clamp-2">
                      {testimonial.testimonial}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Rating: {"★".repeat(testimonial.rating)}</span>
                      <span>Service: {testimonial.serviceName}</span>
                      <span>Category: {testimonial.category}</span>
                      <span>
                        Created:{" "}
                        {new Date(testimonial.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <Button
                      onClick={() => {
                        setSelectedTestimonial(testimonial);
                        setShowDetailsModal(true);
                      }}
                      variant="outline"
                      size="sm"
                    >
                      View
                    </Button>
                    <Button
                      onClick={() => handleEditTestimonial(testimonial)}
                      variant="outline"
                      size="sm"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={() => handleDeleteTestimonial(testimonial._id)}
                      variant="danger"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Add Testimonial Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Testimonial"
      >
        <div className="space-y-4">
          <Input
            label="Client Name"
            value={newTestimonial.clientName}
            onChange={(e) =>
              setNewTestimonial({
                ...newTestimonial,
                clientName: e.target.value,
              })
            }
            placeholder="Enter client name"
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2">
              Testimonial
            </label>
            <textarea
              className="w-full p-2 border-2 border-black rounded"
              rows="4"
              value={newTestimonial.testimonial}
              onChange={(e) =>
                setNewTestimonial({
                  ...newTestimonial,
                  testimonial: e.target.value,
                })
              }
              placeholder="Enter testimonial text"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <Select
                value={newTestimonial.rating}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    rating: parseInt(e.target.value),
                  })
                }
              >
                <option value={1}>1 Star</option>
                <option value={2}>2 Stars</option>
                <option value={3}>3 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={5}>5 Stars</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <Select
                value={newTestimonial.category}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    category: e.target.value,
                  })
                }
              >
                <option value="therapy">Therapy</option>
                <option value="supervision">Supervision</option>
                <option value="group_therapy">Group Therapy</option>
                <option value="workshop">Workshop</option>
                <option value="general">General</option>
              </Select>
            </div>
          </div>
          <Input
            label="Service Name"
            value={newTestimonial.serviceName}
            onChange={(e) =>
              setNewTestimonial({
                ...newTestimonial,
                serviceName: e.target.value,
              })
            }
            placeholder="Enter service name"
          />
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={newTestimonial.isActive}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    isActive: e.target.checked,
                  })
                }
                className="w-4 h-4 mr-2"
              />
              <label className="text-sm font-medium">Active</label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={newTestimonial.isFeatured}
                onChange={(e) =>
                  setNewTestimonial({
                    ...newTestimonial,
                    isFeatured: e.target.checked,
                  })
                }
                className="w-4 h-4 mr-2"
              />
              <label className="text-sm font-medium">Featured</label>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={() => setShowAddModal(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleAddTestimonial} variant="primary">
              Add Testimonial
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Testimonial Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Testimonial"
      >
        {selectedTestimonial && (
          <div className="space-y-4">
            <Input
              label="Client Name"
              value={selectedTestimonial.clientName}
              onChange={(e) =>
                setSelectedTestimonial({
                  ...selectedTestimonial,
                  clientName: e.target.value,
                })
              }
              placeholder="Enter client name"
            />
            <div>
              <label className="block text-sm font-medium mb-2">
                Testimonial
              </label>
              <textarea
                className="w-full p-2 border-2 border-black rounded"
                rows="4"
                value={selectedTestimonial.testimonial}
                onChange={(e) =>
                  setSelectedTestimonial({
                    ...selectedTestimonial,
                    testimonial: e.target.value,
                  })
                }
                placeholder="Enter testimonial text"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Rating</label>
                <Select
                  value={selectedTestimonial.rating}
                  onChange={(e) =>
                    setSelectedTestimonial({
                      ...selectedTestimonial,
                      rating: parseInt(e.target.value),
                    })
                  }
                >
                  <option value={1}>1 Star</option>
                  <option value={2}>2 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={5}>5 Stars</option>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Category
                </label>
                <Select
                  value={selectedTestimonial.category}
                  onChange={(e) =>
                    setSelectedTestimonial({
                      ...selectedTestimonial,
                      category: e.target.value,
                    })
                  }
                >
                  <option value="therapy">Therapy</option>
                  <option value="supervision">Supervision</option>
                  <option value="group_therapy">Group Therapy</option>
                  <option value="workshop">Workshop</option>
                  <option value="general">General</option>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={selectedTestimonial.isActive}
                  onChange={(e) =>
                    setSelectedTestimonial({
                      ...selectedTestimonial,
                      isActive: e.target.checked,
                    })
                  }
                  className="w-4 h-4 mr-2"
                />
                <label className="text-sm font-medium">Active</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={selectedTestimonial.isFeatured}
                  onChange={(e) =>
                    setSelectedTestimonial({
                      ...selectedTestimonial,
                      isFeatured: e.target.checked,
                    })
                  }
                  className="w-4 h-4 mr-2"
                />
                <label className="text-sm font-medium">Featured</label>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button onClick={() => setShowEditModal(false)} variant="outline">
                Cancel
              </Button>
              <Button onClick={handleUpdateTestimonial} variant="primary">
                Update Testimonial
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Testimonial Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Testimonial Details"
        size="lg"
      >
        {selectedTestimonial && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-black mb-2">
                  Client Information
                </h3>
                <div className="space-y-1 text-sm text-black">
                  <p>
                    <strong>Name:</strong> {selectedTestimonial.clientName}
                  </p>
                  <p>
                    <strong>Initials:</strong>{" "}
                    {selectedTestimonial.clientInitials}
                  </p>
                  <p>
                    <strong>Location:</strong>{" "}
                    {selectedTestimonial.location || "Not specified"}
                  </p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-black mb-2">
                  Testimonial Details
                </h3>
                <div className="space-y-1 text-sm text-black">
                  <p>
                    <strong>Rating:</strong>{" "}
                    {"★".repeat(selectedTestimonial.rating)}
                  </p>
                  <p>
                    <strong>Service:</strong> {selectedTestimonial.serviceName}
                  </p>
                  <p>
                    <strong>Category:</strong> {selectedTestimonial.category}
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    {getStatusText(selectedTestimonial)}
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-black mb-2">
                Testimonial Text
              </h3>
              <p className="text-sm text-black bg-gray-50 p-3 rounded">
                "{selectedTestimonial.testimonial}"
              </p>
            </div>
            {selectedTestimonial.therapistResponse && (
              <div>
                <h3 className="font-semibold text-black mb-2">
                  Therapist Response
                </h3>
                <p className="text-sm text-black bg-blue-50 p-3 rounded">
                  "{selectedTestimonial.therapistResponse}"
                </p>
              </div>
            )}
            <div className="flex justify-end space-x-2 pt-4 border-t-2 border-black">
              <Button
                variant="secondary"
                onClick={() => setShowDetailsModal(false)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  handleVerifyTestimonial(selectedTestimonial._id);
                  setShowDetailsModal(false);
                }}
                disabled={selectedTestimonial.isVerified}
              >
                {selectedTestimonial.isVerified ? "Verified" : "Verify"}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TestimonialManagement;
