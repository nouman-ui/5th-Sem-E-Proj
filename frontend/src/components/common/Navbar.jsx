import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Bell, Menu } from "lucide-react";   // ✅ Menu icon added

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);   // ✅ Mobile menu state
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Fetch notifications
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
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* App Name */}
          <h1
            className="text-2xl font-bold text-indigo-600 cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >
            Fitness Tracker
          </h1>

          {user && (
            <div className="flex items-center space-x-4">

              {/* 🔔 Bell Button */}
              <button
                onClick={() => navigate("/notifications")}
                className="relative p-2 rounded-full hover:bg-gray-100 transition"
              >
                <Bell className="w-6 h-6 text-gray-700" />
                {notifications.length > 0 && (
                  <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500"></span>
                )}
              </button>

              {/* ✅ Desktop Logout */}
              <span className="text-gray-700 font-medium hidden sm:inline">
                Hi, {user?.profile?.name || user?.username}
              </span>

              <button
                onClick={handleLogout}
                className="hidden sm:block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition"
              >
                Logout
              </button>

              {/* ✅ Mobile Hamburger */}
              <button
                className="sm:hidden p-2"
                onClick={() => setMobileMenu(!mobileMenu)}
              >
                <Menu className="w-7 h-7 text-gray-700" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ✅ Mobile Menu Drawer */}
      {mobileMenu && (
        <div className="sm:hidden bg-white border-t shadow-md py-3 px-5 space-y-4">
          <button
            className="w-full text-left text-gray-700 font-medium hover:text-indigo-600"
            onClick={() => {
              navigate("/dashboard");
              setMobileMenu(false);
            }}
          >
            Dashboard
          </button>

          <button
            className="w-full text-left text-gray-700 font-medium hover:text-indigo-600"
            onClick={() => {
              navigate("/workouts");
              setMobileMenu(false);
            }}
          >
            Workouts
          </button>

          <button
            className="w-full text-left text-gray-700 font-medium hover:text-indigo-600"
            onClick={() => {
              navigate("/nutrition");
              setMobileMenu(false);
            }}
          >
            Nutrition
          </button>

          <button
            className="w-full text-left text-gray-700 font-medium hover:text-indigo-600"
            onClick={() => {
              navigate("/progress");
              setMobileMenu(false);
            }}
          >
            Progress
          </button>

          <button
            className="w-full text-left text-gray-700 font-medium hover:text-indigo-600"
            onClick={() => {
              navigate("/profile");
              setMobileMenu(false);
            }}
          >
            Profile
          </button>

          <button
            className="w-full text-left text-gray-700 font-medium hover:text-indigo-600"
            onClick={() => {
              navigate("/goals");
              setMobileMenu(false);
            }}
          >
            Goals
          </button>

          <button
            className="w-full text-left text-gray-700 font-medium hover:text-indigo-600"
            onClick={() => {
              navigate("/notifications");
              setMobileMenu(false);
            }}
          >
           Notifications
          </button>

          {/* ✅ Logout */}
          <button
            onClick={handleLogout}
            className="w-full text-left text-gray-700 rounded-md transition font-semibold"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
