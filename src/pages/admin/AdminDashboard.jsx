import React from "react";
import { Card } from "../../components/common";
import { allBookings, clients, messages } from "../../data/mockData";

const AdminDashboard = () => {
  // Use mock data instead of Redux
  const bookings = allBookings;

  // Calculate stats
  const activeClients = clients.filter(
    (client) => client.status === "active"
  ).length;
  const todayBookings = bookings.filter(
    (booking) =>
      new Date(booking.date).toDateString() === new Date().toDateString()
  );
  const pendingBookings = bookings.filter(
    (booking) => booking.status === "pending"
  ).length;
  const unreadMessages = messages.filter(
    (message) => message.status === "unread"
  ).length;

  // Get today's schedule
  const todaysSchedule = todayBookings.sort((a, b) =>
    a.time.localeCompare(b.time)
  );

  // Get recent clients
  const recentClients = clients
    .sort((a, b) => new Date(b.lastSession) - new Date(a.lastSession))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b-2 border-black pb-4">
        <h1 className="text-3xl font-bold text-black">Admin Dashboard</h1>
        <p className="text-black mt-2">Overview of your therapy practice</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="text-center">
          <div className="text-3xl font-bold text-black mb-2">
            {activeClients}
          </div>
          <div className="text-black font-semibold border-b-2 border-black pb-1 mb-2">
            Active Clients
          </div>
          <div className="text-sm text-black">Currently in treatment</div>
        </Card>

        <Card className="text-center">
          <div className="text-3xl font-bold text-black mb-2">
            {todayBookings.length}
          </div>
          <div className="text-black font-semibold border-b-2 border-black pb-1 mb-2">
            Today's Sessions
          </div>
          <div className="text-sm text-black">Scheduled appointments</div>
        </Card>

        <Card className="text-center">
          <div className="text-3xl font-bold text-black mb-2">
            {pendingBookings}
          </div>
          <div className="text-black font-semibold border-b-2 border-black pb-1 mb-2">
            Pending Bookings
          </div>
          <div className="text-sm text-black">Awaiting confirmation</div>
        </Card>

        <Card className="text-center">
          <div className="text-3xl font-bold text-black mb-2">
            {unreadMessages}
          </div>
          <div className="text-black font-semibold border-b-2 border-black pb-1 mb-2">
            Unread Messages
          </div>
          <div className="text-sm text-black">Client communications</div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <h3 className="text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
            Today's Schedule
          </h3>
          {todaysSchedule.length === 0 ? (
            <p className="text-black text-center py-4">
              No sessions scheduled for today
            </p>
          ) : (
            <div className="space-y-3">
              {todaysSchedule.map((booking) => (
                <div key={booking.id} className="border-2 border-black p-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-black">
                        {booking.clientName}
                      </p>
                      <p className="text-sm text-black">{booking.service}</p>
                      {booking.notes && (
                        <p className="text-xs text-black mt-1">
                          {booking.notes}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-black">{booking.time}</p>
                      <span
                        className={`inline-block px-2 py-1 text-xs border-2 ${
                          booking.status === "confirmed"
                            ? "border-green-600 text-green-600"
                            : "border-yellow-600 text-yellow-600"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Messages */}
        <Card>
          <h3 className="text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
            Recent Messages
          </h3>
          {messages.length === 0 ? (
            <p className="text-black text-center py-4">No messages</p>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 5).map((message) => (
                <div key={message.id} className="border-2 border-black p-3">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-semibold text-black">
                      {message.clientName}
                    </p>
                    <span
                      className={`inline-block px-2 py-1 text-xs border-2 ${
                        message.status === "unread"
                          ? "border-red-600 text-red-600"
                          : "border-gray-600 text-gray-600"
                      }`}
                    >
                      {message.status}
                    </span>
                  </div>
                  <p className="text-sm text-black font-semibold mb-1">
                    {message.subject}
                  </p>
                  <p className="text-xs text-black line-clamp-2">
                    {message.message}
                  </p>
                  <p className="text-xs text-black mt-2">
                    {new Date(message.receivedAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Recent Clients */}
      <Card>
        <h3 className="text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
          Recent Clients
        </h3>
        {recentClients.length === 0 ? (
          <p className="text-black text-center py-4">No clients</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentClients.map((client) => (
              <div key={client.id} className="border-2 border-black p-4">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-gray-200 border-2 border-black flex items-center justify-center mr-3">
                    <span className="text-sm font-bold text-black">
                      {client.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-black">{client.name}</p>
                    <p className="text-sm text-black">{client.email}</p>
                  </div>
                </div>
                <div className="space-y-1 text-sm text-black">
                  <p>
                    <strong>Status:</strong> {client.status}
                  </p>
                  <p>
                    <strong>Sessions:</strong> {client.totalSessions}
                  </p>
                  <p>
                    <strong>Last Session:</strong> {client.lastSession}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-xl font-bold text-black mb-4 border-b-2 border-black pb-2">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a
            href="/sudo/7777/bookings"
            className="p-4 border-2 border-black text-center hover:bg-black hover:text-white transition-colors"
          >
            <div className="text-2xl mb-2">📅</div>
            <div className="font-semibold text-black">Manage Bookings</div>
          </a>
          <a
            href="/sudo/7777/clients"
            className="p-4 border-2 border-black text-center hover:bg-black hover:text-white transition-colors"
          >
            <div className="text-2xl mb-2">👥</div>
            <div className="font-semibold text-black">View Clients</div>
          </a>
          <a
            href="/sudo/7777/content"
            className="p-4 border-2 border-black text-center hover:bg-black hover:text-white transition-colors"
          >
            <div className="text-2xl mb-2">📝</div>
            <div className="font-semibold text-black">Edit Content</div>
          </a>
          <a
            href="/sudo/7777/settings"
            className="p-4 border-2 border-black text-center hover:bg-black hover:text-white transition-colors"
          >
            <div className="text-2xl mb-2">⚙️</div>
            <div className="font-semibold text-black">Settings</div>
          </a>
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;
