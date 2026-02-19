import React from "react";
import { Dumbbell, Apple, BarChart3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Dashboard = () => {
  const stats = [
    { icon: <Dumbbell size={28} />, label: "Total Workouts", value: 24 },
    { icon: <Apple size={28} />, label: "Meals Logged", value: 56 },
    { icon: <BarChart3 size={28} />, label: "Progress Entries", value: 12 },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <Card
            key={i}
            className="flex items-center space-x-4 p-5 shadow-md rounded-2xl bg-white hover:shadow-lg transition"
          >
            <div className="p-3 bg-indigo-100 rounded-full text-indigo-600">
              {stat.icon}
            </div>
            <CardContent className="flex flex-col">
              <span className="text-sm text-gray-500">{stat.label}</span>
              <span className="text-xl font-semibold">{stat.value}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow p-6 mt-8">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <p className="text-gray-600">Coming soon: activity feed integration!</p>
      </div>
    </div>
  );
};

export default Dashboard;
