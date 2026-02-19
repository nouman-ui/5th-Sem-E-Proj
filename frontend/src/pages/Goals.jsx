import React, { useEffect, useState } from "react";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
import { useAuth } from "../context/AuthContext";

const GoalsPage = () => {
  const token = localStorage.getItem("token");
  const { user } = useAuth();

  const [goals, setGoals] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [targetDate, setTargetDate] = useState("");

  const fetchGoals = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/goals", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setGoals(data);
    } catch (err) {
      console.error("Failed to load goals", err);
    }
  };

  const createGoal = async () => {
    if (!title) return alert("Title required");

    try {
      const res = await fetch("http://localhost:5000/api/goals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description: desc, targetDate }),
      });

      const data = await res.json();
      setGoals([data, ...goals]);
      setTitle("");
      setDesc("");
      setTargetDate("");
    } catch (err) {
      console.error("Failed to create goal", err);
    }
  };

  const deleteGoal = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/goals/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      setGoals(goals.filter((g) => g._id !== id));
    } catch (err) {
      console.error("Failed to delete goal", err);
    }
  };

  const completeGoal = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/goals/complete/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      setGoals(goals.map((g) => (g._id === id ? data : g)));
    } catch (err) {
      console.error("Failed to complete goal", err);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Your Goals
      </h1>

      {/* Add Goal */}
      <Card title="Add New Goal">
        <div className="flex flex-col md:flex-row gap-2 mb-3">
          <input
            type="text"
            placeholder="Goal Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border px-2 py-1 rounded w-full"
          />
          <input
            type="text"
            placeholder="Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="border px-2 py-1 rounded w-full"
          />
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="border px-2 py-1 rounded w-full"
          />
          <Button onClick={createGoal}>Add Goal</Button>
        </div>
      </Card>

      {/* Goals List */}
      <div className="mt-6">
        <Card title="Goals List">
          {goals.length === 0 ? (
            <p className="text-gray-600">No goals created yet.</p>
          ) : (
            <ul className="space-y-3">
              {goals.map((g) => (
                <li
                  key={g._id}
                  className={`p-3 border rounded flex justify-between items-center ${
                    g.completed ? "bg-green-50" : "bg-white"
                  }`}
                >
                  <div>
                    <p
                      className={`font-semibold ${
                        g.completed ? "line-through text-gray-500" : ""
                      }`}
                    >
                      {g.title}
                    </p>
                    {g.description && (
                      <p className="text-sm text-gray-600">{g.description}</p>
                    )}
                    {g.targetDate && (
                      <p className="text-xs text-gray-400">
                        Target: {new Date(g.targetDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {!g.completed && (
                      <Button onClick={() => completeGoal(g._id)}>
                        Complete
                      </Button>
                    )}
                    <Button variant="outline" onClick={() => deleteGoal(g._id)}>
                      Delete
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
};

export default GoalsPage;
