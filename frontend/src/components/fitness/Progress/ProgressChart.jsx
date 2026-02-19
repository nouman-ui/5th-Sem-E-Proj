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

const ProgressChart = ({ data }) => {
  if (!data || data.length === 0) return <p>No workout data to display.</p>;

  return (
    <div className="p-4 border rounded-lg bg-gray-50 shadow-sm mt-4">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="totalWeight" stroke="#4f46e5" name="Total Weight" />
          <Line type="monotone" dataKey="totalReps" stroke="#16a34a" name="Total Reps" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
