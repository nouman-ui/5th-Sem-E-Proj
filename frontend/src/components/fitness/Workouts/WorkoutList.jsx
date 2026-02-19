import React from "react";
import { Dumbbell, Clock, Trash2, Edit3 } from "lucide-react";

const WorkoutList = ({ workouts, onDelete }) => {
  if (!workouts.length) {
    return (
      <p className="text-gray-500 text-center">
        No workouts added yet. Start tracking your progress! 💪
      </p>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {workouts.map((workout) => (
        <div
          key={workout._id}
          className="bg-white shadow-md hover:shadow-lg rounded-2xl border border-gray-200 p-5 transition-all duration-200"
        >
          {/* 🏋️ Workout Header */}
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Dumbbell className="w-5 h-5 text-indigo-600" />
                {workout.workoutName}
              </h3>
              <p className="text-sm text-gray-500 capitalize">
                Category: <span className="font-medium">{workout.category}</span>
              </p>
              <p className="text-xs text-gray-400">
                {new Date(workout.date).toLocaleDateString()}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => onDelete(workout._id)}
                className="text-red-600 hover:text-red-800"
                title="Delete"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 📋 Exercises */}
          <div className="bg-gray-50 rounded-lg p-3 mb-3">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              Exercises:
            </h4>
            {workout.exercises && workout.exercises.length > 0 ? (
              <ul className="space-y-1">
                {workout.exercises.map((ex, i) => (
                  <li
                    key={i}
                    className="text-sm text-gray-600 flex justify-between border-b last:border-none pb-1"
                  >
                    <span>{ex.exerciseName}</span>
                    <span className="text-gray-500">
                      {workout.category === "strength" ? (
                        <>
                          {ex.sets} sets × {ex.reps} reps @ {ex.weight} kg
                        </>
                      ) : (
                        <>
                          {ex.duration || 0} min
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-400">No exercises added</p>
            )}
          </div>

          {/* 📝 Notes */}
          {workout.notes && (
            <div className="border-t pt-2 mt-2 text-sm text-gray-600 italic">
              “{workout.notes}”
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default WorkoutList;
