import React, { useState, useEffect } from "react";
import WorkoutForm from "../components/fitness/Workouts/WorkoutForm";
import WorkoutList from "../components/fitness/Workouts/WorkoutList";
import { useToast } from "../context/ToastContext";
import { X } from "lucide-react";       // ✅ added
import { useNavigate } from "react-router-dom";   // ✅ added

const Workouts = () => {
  const [workouts, setWorkouts] = useState([]);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();       // ✅ added

  const token = localStorage.getItem("token");

  const fetchWorkouts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/workouts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setWorkouts(data);
    } catch {
      showToast("Error fetching workouts", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const handleSubmit = async (formData) => {
    const method = editingWorkout ? "PUT" : "POST";
    const url = editingWorkout
      ? `http://localhost:5000/api/workouts/${editingWorkout._id}`
      : "http://localhost:5000/api/workouts";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        fetchWorkouts();
        setEditingWorkout(null);
        showToast(
          editingWorkout
            ? "Workout updated successfully ✅"
            : "Workout added successfully 💪",
          "success"
        );
      } else {
        showToast(data.message || "Error saving workout", "error");
      }
    } catch {
      showToast("Failed to save workout", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workout?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/workouts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        fetchWorkouts();
        showToast("Workout deleted successfully ❌", "info");
      } else {
        showToast(data.message || "Error deleting workout", "error");
      }
    } catch {
      showToast("Failed to delete workout", "error");
    }
  };

  const handleEdit = (workout) => setEditingWorkout(workout);

  return (
    <div className="p-4 space-y-6 relative">

      {/* ✅ Close Icon */}
      <button
        onClick={() => navigate("/dashboard")}
        className="absolute top-4 right-4 text-gray-600 hover:text-red-500 transition"
      >
        <X size={26} />
      </button>

      <h1 className="text-2xl font-bold text-indigo-700">Create Workout</h1>

      <WorkoutForm
        onSubmit={handleSubmit}
        editingWorkout={editingWorkout}
        cancelEdit={() => setEditingWorkout(null)}
      />

      {loading ? (
        <p className="text-center text-gray-500">Loading workouts...</p>
      ) : (
        <WorkoutList
          workouts={workouts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Workouts;
