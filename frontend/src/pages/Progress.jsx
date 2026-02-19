import React, { useEffect, useState } from "react";
import ProgressChart from "../components/fitness/Progress/ProgressChart";
import NutritionChart from "../components/fitness/Progress/NutritionChart";

const ProgressPage = () => {
  const [workoutData, setWorkoutData] = useState([]);
  const [nutritionData, setNutritionData] = useState([]);
  const [viewType, setViewType] = useState("weekly"); // weekly or monthly

  const token = localStorage.getItem("token");

  // Helper to aggregate data for weekly/monthly
  const aggregateData = (data, type) => {
    const map = {};
    data.forEach((item) => {
      let key;
      const date = new Date(item.date);
      if (type === "weekly") {
        const startOfWeek = new Date(date.setDate(date.getDate() - date.getDay()));
        key = startOfWeek.toISOString().split("T")[0];
      } else {
        key = date.toISOString().slice(0, 7); // YYYY-MM
      }

      if (!map[key]) map[key] = { totalWeight: 0, totalReps: 0, category: item.category };
      map[key].totalWeight += item.totalWeight;
      map[key].totalReps += item.totalReps;
    });

    return Object.keys(map).map((k) => ({ date: k, ...map[k] }));
  };

  // Fetch Workout Progress
  const fetchWorkoutProgress = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/workouts/progress", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setWorkoutData(aggregateData(data, viewType));
    } catch (err) {
      console.error("Error fetching workout:", err);
    }
  };

  // Fetch Nutrition Progress
  const fetchNutritionProgress = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/nutrition/progress", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setNutritionData(data);
    } catch (err) {
      console.error("Error fetching nutrition:", err);
    }
  };

  // Initial fetch + interval for real-time update
  useEffect(() => {
    fetchWorkoutProgress();
    fetchNutritionProgress();

    const interval = setInterval(() => {
      fetchWorkoutProgress();
      fetchNutritionProgress();
    }, 5000);

    return () => clearInterval(interval);
  }, [viewType]);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Workout Progress</h1>
        <div>
          <button
            className={`px-3 py-1 border rounded-l ${viewType === "weekly" ? "bg-blue-500 text-white" : ""}`}
            onClick={() => setViewType("weekly")}
          >
            Weekly
          </button>
          <button
            className={`px-3 py-1 border rounded-r ${viewType === "monthly" ? "bg-blue-500 text-white" : ""}`}
            onClick={() => setViewType("monthly")}
          >
            Monthly
          </button>
        </div>
      </div>

      <ProgressChart data={workoutData} />

      <h1 className="text-2xl font-bold mt-10 mb-4">Nutrition Progress</h1>
      <NutritionChart data={nutritionData} />
    </div>
  );
};

export default ProgressPage;
