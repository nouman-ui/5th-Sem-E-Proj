import React, { useEffect, useState } from "react";
import Card from "../components/common/Card";

const NotificationsPage = () => {
  const token = localStorage.getItem("token");
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setNotifications(data);
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Notifications
      </h1>

      <Card title="All Notifications">
        {notifications.length === 0 ? (
          <p className="text-gray-600">No notifications found</p>
        ) : (
          <ul className="space-y-2 max-h-[70vh] overflow-y-auto">
            {notifications.map((note) => (
              <li
                key={note._id}
                className="p-2 border-b border-gray-200 text-sm"
              >
                {note.message}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
};

export default NotificationsPage;
