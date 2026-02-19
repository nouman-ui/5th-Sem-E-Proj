// src/components/fitness/Progress/ProgressList.jsx
import React from "react";

const ProgressList = ({ items, onEdit, onDelete }) => {
  if (!items || items.length === 0) {
    return <p className="text-gray-500 mt-2">No progress data available.</p>;
  }

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item._id}
          className="p-3 border rounded-lg shadow-sm flex justify-between items-center bg-gray-50"
        >
          <div>
            <p className="font-semibold">{item.workoutName}</p>
            <p className="text-sm text-gray-600">
              Date: {new Date(item.date).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-500">
              Total Weight: {item.totalWeight} kg
            </p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(item)}
              className="text-indigo-600 hover:underline text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(item._id)}
              className="text-red-500 hover:underline text-sm"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ProgressList;
