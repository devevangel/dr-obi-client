import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  Input,
  Modal,
  LoadingSpinner,
} from "../../components/common";
import { toast } from "react-hot-toast";
import { clients } from "../../data/mockData";

const ClientManagement = () => {
  const [clientsList, setClientsList] = useState(clients);
  const [currentClient, setCurrentClient] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [newClient, setNewClient] = useState({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    emergencyContact: "",
    notes: "",
  });

  const filteredClients = clientsList.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddClient = () => {
    const clientData = {
      ...newClient,
      id: Date.now(),
      lastSession: new Date().toISOString().split("T")[0],
      totalSessions: 0,
      status: "active",
    };

    setLoading(true);
    setTimeout(() => {
      setClientsList([clientData, ...clientsList]);
      setLoading(false);
      toast.success("Client added successfully");
      setShowAddModal(false);
      setNewClient({
        name: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        emergencyContact: "",
        notes: "",
      });
    }, 1000);
  };

  const handleEditClient = (client) => {
    setSelectedClient(client);
    setShowEditModal(true);
  };

  const handleUpdateClient = () => {
    setLoading(true);
    setTimeout(() => {
      setClientsList(
        clientsList.map((client) =>
          client.id === selectedClient.id ? selectedClient : client
        )
      );
      setLoading(false);
      toast.success("Client updated successfully");
      setShowEditModal(false);
      setSelectedClient(null);
    }, 1000);
  };

  const handleDeleteClient = (clientId) => {
    if (window.confirm("Are you sure you want to delete this client?")) {
      setLoading(true);
      setTimeout(() => {
        setClientsList(clientsList.filter((client) => client.id !== clientId));
        setLoading(false);
        toast.success("Client deleted successfully");
      }, 1000);
    }
  };

  const handleViewDetails = (clientId) => {
    const client = clientsList.find((c) => c.id === clientId);
    if (client) {
      setCurrentClient(client);
      setShowDetailsModal(true);
    } else {
      toast.error("Client not found");
    }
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
          Client Management
        </h1>
        <Button onClick={() => setShowAddModal(true)} variant="primary">
          Add New Client
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="flex items-center space-x-4">
          <Input
            type="text"
            placeholder="Search clients by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
          <span className="text-sm text-gray-600">
            {filteredClients.length} client(s) found
          </span>
        </div>
      </Card>

      {/* Clients List */}
      <Card>
        <h2 className="text-lg font-semibold mb-4 border-b-2 border-black pb-2">
          All Clients
        </h2>

        {filteredClients.length === 0 ? (
          <p className="text-gray-600 p-8 text-center border-2 border-dashed border-gray-300">
            No clients found
          </p>
        ) : (
          <div className="space-y-2">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="flex items-center justify-between p-4 border-2 border-black"
              >
                <div className="flex-1">
                  <h3 className="font-semibold">{client.name}</h3>
                  <p className="text-sm text-gray-600">{client.email}</p>
                  <p className="text-sm text-gray-600">{client.phone}</p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleViewDetails(client.id)}
                    variant="outline"
                    size="sm"
                  >
                    View Details
                  </Button>
                  <Button
                    onClick={() => handleEditClient(client)}
                    variant="outline"
                    size="sm"
                  >
                    Edit
                  </Button>
                  <Button
                    onClick={() => handleDeleteClient(client.id)}
                    variant="danger"
                    size="sm"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Add Client Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Client"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <Input
              value={newClient.name}
              onChange={(e) =>
                setNewClient({ ...newClient, name: e.target.value })
              }
              placeholder="Enter client's full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input
              type="email"
              value={newClient.email}
              onChange={(e) =>
                setNewClient({ ...newClient, email: e.target.value })
              }
              placeholder="Enter email address"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <Input
              value={newClient.phone}
              onChange={(e) =>
                setNewClient({ ...newClient, phone: e.target.value })
              }
              placeholder="Enter phone number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Date of Birth
            </label>
            <Input
              type="date"
              value={newClient.dateOfBirth}
              onChange={(e) =>
                setNewClient({ ...newClient, dateOfBirth: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Emergency Contact
            </label>
            <Input
              value={newClient.emergencyContact}
              onChange={(e) =>
                setNewClient({ ...newClient, emergencyContact: e.target.value })
              }
              placeholder="Emergency contact name and phone"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Notes</label>
            <textarea
              className="w-full p-2 border-2 border-black rounded"
              rows="3"
              value={newClient.notes}
              onChange={(e) =>
                setNewClient({ ...newClient, notes: e.target.value })
              }
              placeholder="Additional notes about the client"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button onClick={() => setShowAddModal(false)} variant="outline">
              Cancel
            </Button>
            <Button onClick={handleAddClient} variant="primary">
              Add Client
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Client Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Client"
      >
        {selectedClient && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <Input
                value={selectedClient.name}
                onChange={(e) =>
                  setSelectedClient({ ...selectedClient, name: e.target.value })
                }
                placeholder="Enter client's full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                value={selectedClient.email}
                onChange={(e) =>
                  setSelectedClient({
                    ...selectedClient,
                    email: e.target.value,
                  })
                }
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <Input
                value={selectedClient.phone}
                onChange={(e) =>
                  setSelectedClient({
                    ...selectedClient,
                    phone: e.target.value,
                  })
                }
                placeholder="Enter phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Date of Birth
              </label>
              <Input
                type="date"
                value={selectedClient.dateOfBirth}
                onChange={(e) =>
                  setSelectedClient({
                    ...selectedClient,
                    dateOfBirth: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Emergency Contact
              </label>
              <Input
                value={selectedClient.emergencyContact}
                onChange={(e) =>
                  setSelectedClient({
                    ...selectedClient,
                    emergencyContact: e.target.value,
                  })
                }
                placeholder="Emergency contact name and phone"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Notes</label>
              <textarea
                className="w-full p-2 border-2 border-black rounded"
                rows="3"
                value={selectedClient.notes}
                onChange={(e) =>
                  setSelectedClient({
                    ...selectedClient,
                    notes: e.target.value,
                  })
                }
                placeholder="Additional notes about the client"
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button onClick={() => setShowEditModal(false)} variant="outline">
                Cancel
              </Button>
              <Button onClick={handleUpdateClient} variant="primary">
                Update Client
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Client Details Modal */}
      <Modal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        title="Client Details"
      >
        {currentClient && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Name
                </label>
                <p className="font-semibold">{currentClient.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Email
                </label>
                <p>{currentClient.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Phone
                </label>
                <p>{currentClient.phone}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Date of Birth
                </label>
                <p>{currentClient.dateOfBirth}</p>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-600">
                  Emergency Contact
                </label>
                <p>{currentClient.emergencyContact}</p>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-600">
                  Notes
                </label>
                <p className="whitespace-pre-wrap">{currentClient.notes}</p>
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                onClick={() => setShowDetailsModal(false)}
                variant="outline"
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ClientManagement;
