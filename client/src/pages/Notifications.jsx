import { useState } from "react";
import {
  FiBell,
  FiTrash2,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

function Notifications() {
  const [notifications, setNotifications] = useState(
    JSON.parse(localStorage.getItem("notifications")) || [
      {
        id: 1,
        title: "Visitor Approval Request",
        message: "A visitor is waiting for approval at Gate 1.",
        type: "visitor",
        read: false,
      },
      {
        id: 2,
        title: "Complaint Updated",
        message: "Your plumbing complaint is now In Progress.",
        type: "complaint",
        read: false,
      },
      {
        id: 3,
        title: "Payment Reminder",
        message: "Maintenance bill due in 3 days.",
        type: "payment",
        read: true,
      },
    ]
  );

  const markAsRead = (id) => {
    const updated = notifications.map((item) =>
      item.id === id
        ? { ...item, read: true }
        : item
    );

    setNotifications(updated);

    localStorage.setItem(
      "notifications",
      JSON.stringify(updated)
    );
  };

  const deleteNotification = (id) => {
    const updated = notifications.filter(
      (item) => item.id !== id
    );

    setNotifications(updated);

    localStorage.setItem(
      "notifications",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Notifications
        </h1>

        <p className="text-gray-500">
          Society alerts and updates
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Total Notifications
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {notifications.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Unread
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-2">
            {
              notifications.filter(
                (n) => !n.read
              ).length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Read
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {
              notifications.filter(
                (n) => n.read
              ).length
            }
          </h2>
        </div>

      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl shadow-sm">

        <div className="p-5 border-b">
          <h2 className="text-xl font-bold">
            Recent Notifications
          </h2>
        </div>

        {notifications.length > 0 ? (

          <div className="divide-y">

            {notifications.map((item) => (

              <div
                key={item.id}
                className="p-5 flex justify-between items-center"
              >
                <div className="flex items-start gap-4">

                  <div
                    className={`p-3 rounded-xl ${
                      item.read
                        ? "bg-green-100"
                        : "bg-yellow-100"
                    }`}
                  >
                    {item.read ? (
                      <FiCheckCircle className="text-green-600" />
                    ) : (
                      <FiAlertCircle className="text-yellow-600" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      {item.message}
                    </p>
                  </div>

                </div>

                <div className="flex gap-2">

                  {!item.read && (
                    <button
                      onClick={() =>
                        markAsRead(item.id)
                      }
                      className="bg-green-500 text-white px-3 py-2 rounded-lg"
                    >
                      Read
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteNotification(item.id)
                    }
                    className="bg-red-500 text-white p-2 rounded-lg"
                  >
                    <FiTrash2 />
                  </button>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="py-16 text-center">

            <FiBell className="text-6xl text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold">
              No Notifications
            </h2>

            <p className="text-gray-500 mt-2">
              You're all caught up.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Notifications;