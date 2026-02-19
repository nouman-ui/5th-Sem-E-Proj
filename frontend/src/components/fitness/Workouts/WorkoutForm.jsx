import React, { useState, useEffect } from "react";

const WorkoutForm = ({ onSubmit, editingWorkout, cancelEdit }) => {
  const [formData, setFormData] = useState({
    workoutName: "",
    category: "strength",
    exercises: [{ exerciseName: "", sets: 3, reps: 10, weight: 0 }],
    notes: "",
  });

  // 🔁 Update when editing
  useEffect(() => {
    if (editingWorkout) setFormData(editingWorkout);
  }, [editingWorkout]);

  // 🧠 Suggestion lists
  const exerciseSuggestions = {
    strength: [
      "Bench Press",
      "Squat",
      "Deadlift",
      "Overhead Press",
      "Barbell Row",
      "Pull Ups",
    ],
    cardio: [
      "Running",
      "Cycling",
      "Swimming",
      "Rowing",
      "Jump Rope",
      "Elliptical",
    ],
    flexibility: ["Yoga", "Stretching", "Pilates", "Foam Rolling"],
    mobility: ["Dynamic Stretch", "Joint Circles", "Hip Opener", "Shoulder Flow"],
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleExerciseChange = (index, e) => {
    const { name, value } = e.target;
    const updatedExercises = [...formData.exercises];
    updatedExercises[index][name] = value;
    setFormData({ ...formData, exercises: updatedExercises });
  };

  const addExercise = () => {
    setFormData({
      ...formData,
      exercises: [
        ...formData.exercises,
        { exerciseName: "", sets: 3, reps: 10, weight: 0 },
      ],
    });
  };

  const removeExercise = (index) => {
    const updatedExercises = [...formData.exercises];
    updatedExercises.splice(index, 1);
    setFormData({ ...formData, exercises: updatedExercises });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      workoutName: "",
      category: "strength",
      exercises: [{ exerciseName: "", sets: 3, reps: 10, weight: 0 }],
      notes: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md space-y-4"
    >
      <div>
        <label className="block font-semibold mb-1">Workout Name</label>
        <input
          type="text"
          name="workoutName"
          value={formData.workoutName}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          placeholder="Leg Day, Push Day, Cardio Session..."
          required
        />
      </div>

      <div>
        <label className="block font-semibold mb-1">Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        >
          <option value="strength">Strength</option>
          <option value="cardio">Cardio</option>
          <option value="flexibility">Flexibility</option>
          <option value="mobility">Mobility</option>
        </select>
      </div>

      {/* 🏋️ Exercise List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-700">Exercises</h3>
        {formData.exercises.map((exercise, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end border-b pb-2"
          >
            <div className="relative">
              <input
                type="text"
                name="exerciseName"
                list={`suggestions-${formData.category}`}
                value={exercise.exerciseName}
                onChange={(e) => handleExerciseChange(index, e)}
                placeholder="Exercise Name"
                className="border p-2 rounded w-full"
                required
              />
              <datalist id={`suggestions-${formData.category}`}>
                {exerciseSuggestions[formData.category].map((ex, i) => (
                  <option key={i} value={ex} />
                ))}
              </datalist>
            </div>

            <input
              type="number"
              name="sets"
              placeholder="Sets"
              value={exercise.sets}
              onChange={(e) => handleExerciseChange(index, e)}
              className="border p-2 rounded"
              required
            />

            <input
              type="number"
              name="reps"
              placeholder="Reps"
              value={exercise.reps}
              onChange={(e) => handleExerciseChange(index, e)}
              className="border p-2 rounded"
              required
            />

            {formData.category === "strength" ? (
              <input
                type="number"
                name="weight"
                placeholder="Weight (kg)"
                value={exercise.weight}
                onChange={(e) => handleExerciseChange(index, e)}
                className="border p-2 rounded"
              />
            ) : (
              <input
                type="number"
                name="duration"
                placeholder="Duration (min)"
                value={exercise.duration || ""}
                onChange={(e) => handleExerciseChange(index, e)}
                className="border p-2 rounded"
              />
            )}

            <button
              type="button"
              onClick={() => removeExercise(index)}
              className="text-red-500 font-semibold"
            >
              ✖
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addExercise}
          className="bg-indigo-500 text-white px-3 py-2 rounded-md hover:bg-indigo-600"
        >
          + Add Exercise
        </button>
      </div>

      <div>
        <label className="block font-semibold mb-1">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          placeholder="Any notes about this workout..."
        />
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          {editingWorkout ? "Update Workout" : "Add Workout"}
        </button>
        {editingWorkout && (
          <button
            type="button"
            onClick={cancelEdit}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default WorkoutForm;
