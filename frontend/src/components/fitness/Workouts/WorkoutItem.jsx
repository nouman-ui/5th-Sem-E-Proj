import React from "react";

const WorkoutItem = ({ workout, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow p-4 rounded flex justify-between items-center hover:shadow-md transition">
      <div>
        <h2 className="font-semibold text-lg text-gray-800">{workout.workoutName}</h2>
        <p className="text-sm text-gray-600 capitalize">{workout.category}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(workout)}
          className="text-blue-600 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(workout._id)}
          className="text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default WorkoutItem;
