// frontend/src/components/fitness/Nutrition/NutritionAnalytics.jsx
import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const API = 'http://localhost:5000';

const NutritionAnalytics = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(()=>{
    const fetchChart = async () => {
      try {
        const res = await fetch(`${API}/api/nutrition/chart/data?days=30`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const d = await res.json();
        setData(d);
      } catch (err) {
        console.error(err);
      }
    };
    fetchChart();
  }, []);

  if (!data || data.length === 0) return <p className="text-sm text-gray-500">No nutrition analytics yet.</p>;

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm">
      <h4 className="font-semibold mb-3">Calories (last 30 days)</h4>
      <div className="w-full h-56">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="calories" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default NutritionAnalytics;
