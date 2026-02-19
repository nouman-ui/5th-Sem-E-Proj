import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Menu, X } from "lucide-react";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Navbar / Toggle Button */}
      <div className="md:hidden bg-indigo-700 text-white flex items-center justify-between px-4 py-3 shadow-lg fixed top-0 left-0 right-0 z-50">
        <h1 className="text-xl font-bold">Fitness Tracker</h1>
        <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-indigo-700 text-white flex flex-col justify-between shadow-xl transform 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:w-64 w-64 transition-transform duration-300 z-40`}
      >
        <div>
          {/* Logo / Title */}
          <div className="hidden md:block px-6 py-5 text-2xl font-extrabold tracking-wide border-b border-indigo-500">
            <Link to="/" className="hover:text-indigo-200 transition">
              Fitness Tracker
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 flex flex-col space-y-2 px-4">
            <Link
              to="/dashboard"
              className="hover:bg-indigo-600 rounded-md px-3 py-2 transition"
              onClick={() => setIsOpen(false)}
            >
              Dashboard
            </Link>

            <Link
              to="/workouts"
              className="hover:bg-indigo-600 rounded-md px-3 py-2 transition"
              onClick={() => setIsOpen(false)}
            >
              Workouts
            </Link>

            <Link
              to="/nutrition"
              className="hover:bg-indigo-600 rounded-md px-3 py-2 transition"
              onClick={() => setIsOpen(false)}
            >
              Nutrition
            </Link>

            <Link
              to="/progress"
              className="hover:bg-indigo-600 rounded-md px-3 py-2 transition"
              onClick={() => setIsOpen(false)}
            >
              Progress
            </Link>

            <Link
              to="/goals"
              className="hover:bg-indigo-600 rounded-md px-3 py-2 transition"
              onClick={() => setIsOpen(false)}
            >
              Goals
            </Link>

            <Link
              to="/notifications"
              className="hover:bg-indigo-600 rounded-md px-3 py-2 transition flex items-center justify-between"
              onClick={() => setIsOpen(false)}
            >
              Notifications
            </Link>

            <Link
              to="/profile"
              className="hover:bg-indigo-600 rounded-md px-3 py-2 transition"
              onClick={() => setIsOpen(false)}
            >
              Profile
            </Link>
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="px-4 py-5 border-t border-indigo-500">
          {user ? (
            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="w-full text-left bg-indigo-800 hover:bg-indigo-900 rounded-md px-3 py-2 transition"
            >
              Logout
            </button>
          ) : (
            <div className="flex flex-col space-y-2">
              <Link
                to="/login"
                className="hover:bg-indigo-600 rounded-md px-3 py-2 text-center"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-800 hover:bg-indigo-900 rounded-md px-3 py-2 text-center"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Overlay for mobile (click outside to close) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden z-30"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
