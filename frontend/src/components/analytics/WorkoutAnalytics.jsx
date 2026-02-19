import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const WorkoutAnalytics = () => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  // 🟢 Fetch data from backend
  const fetchChartData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/workouts/chart/data", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok) {
        setChartData(data);
      } else {
        console.error("Chart data error:", data.message);
      }
    } catch (err) {
      console.error("Error fetching chart data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchChartData();
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md space-y-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        Workout Progress Analytics
      </h2>

      {loading ? (
        <p className="text-gray-500 text-center">Loading charts...</p>
      ) : chartData.length === 0 ? (
        <p className="text-gray-500 text-center">
          No workout data available yet.
        </p>
      ) : (
        <>
          {/* Line Chart - Total Weight Over Time */}
          <div className="w-full h-64">
            <ResponsiveContainer>
              <LineChart
                data={chartData}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="totalWeight"
                  stroke="#8884d8"
                  strokeWidth={3}
                  activeDot={{ r: 6 }}
                  name="Total Weight (kg)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Workout Volume */}
          <div className="w-full h-64">
            <ResponsiveContainer>
              <BarChart
                data={chartData}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="totalWeight"
                  fill="#82ca9d"
                  name="Total Weight Lifted (kg)"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default WorkoutAnalytics;
