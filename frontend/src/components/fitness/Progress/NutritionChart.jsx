import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const NutritionChart = ({ data }) => {
  if (!data || data.length === 0) return <p>No nutrition data to display.</p>;

  return (
    <div className="p-4 border rounded-lg bg-gray-50 shadow-sm mt-4">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="calories" stroke="#f59e0b" name="Calories" />
          <Line type="monotone" dataKey="protein" stroke="#4ade80" name="Protein" />
          <Line type="monotone" dataKey="carbs" stroke="#3b82f6" name="Carbs" />
          <Line type="monotone" dataKey="fat" stroke="#ef4444" name="Fat" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NutritionChart;
