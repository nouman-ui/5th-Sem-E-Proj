import React, { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";

const Nutrition = () => {
  const [query, setQuery] = useState("");
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [myMeals, setMyMeals] = useState([]);
  const [showSearch, setShowSearch] = useState(true); // 🔍 Hide search after selecting meal
  // 🔍 Search food
  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/nutrition/search?query=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      if (res.ok) setFoods(data);
      else {
        setFoods([]);
        alert(data.message || "No food found");
      }
    } catch (error) {
      console.error("Search error:", error);
      alert("Something went wrong while searching food.");
    } finally {
      setLoading(false);
    }
  };

  // 💾 Save meal
  const handleSave = async (food, mealType) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first.");

      const res = await fetch("http://localhost:5000/api/nutrition/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...food, mealType }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Meal saved successfully!");
        const updatedMeals = [data, ...myMeals];
        setMyMeals(updatedMeals);
        localStorage.setItem("myMeals", JSON.stringify(updatedMeals));
        setShowSearch(false); // 🔥 Hide search after saving
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error saving meal");
    }
  };

  // 🗑️ Delete meal
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first.");

      const res = await fetch(`http://localhost:5000/api/nutrition/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const updatedMeals = myMeals.filter((meal) => meal._id !== id);
        setMyMeals(updatedMeals);
        localStorage.setItem("myMeals", JSON.stringify(updatedMeals));
      } else {
        alert("Failed to delete meal");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 📋 Fetch saved meals
  const fetchMyMeals = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch("http://localhost:5000/api/nutrition/my-meals", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok) {
        setMyMeals(data);
        localStorage.setItem("myMeals", JSON.stringify(data));
      }
    } catch (err) {
      console.error(err);
      // fallback from localStorage
      const localData = localStorage.getItem("myMeals");
      if (localData) setMyMeals(JSON.parse(localData));
    }
  };

  useEffect(() => {
    fetchMyMeals();
  }, []);

  return (
    <div className="p-6 space-y-6 bg-white shadow-md rounded-xl">
      <h2 className="text-2xl font-bold text-indigo-700">🍎 Nutrition Tracker</h2>

      {/* 🔍 Search Bar */}
      {showSearch && (
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Search food (e.g. egg, rice, milk)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border rounded-lg p-2 flex-1"
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      )}

      {/* 🍽 Search Results */}
      {showSearch && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {foods.map((food, index) => (
            <div
              key={index}
              className="p-4 border rounded-lg shadow-sm bg-gray-50 hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg capitalize">{food.foodName}</h3>
              <p>Calories: <span className="font-medium">{food.calories}</span></p>
              <p>Protein: <span className="font-medium">{food.protein}g</span></p>
              <p>Carbs: <span className="font-medium">{food.carbs}g</span></p>
              <p>Fat: <span className="font-medium">{food.fat}g</span></p>
              <p className="text-sm text-gray-500">
                Serving: {food.servingUnit}
              </p>

              {/* Meal Selection */}
              <div className="mt-3 flex items-center space-x-2">
                <select
                  defaultValue=""
                  className="border rounded-lg p-1 text-sm"
                  onChange={(e) => handleSave(food, e.target.value)}
                >
                  <option value="" disabled>
                    Save as meal...
                  </option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🧾 Saved Meals */}
      {myMeals.length > 0 && (
        <div>
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold mt-6 mb-2">🍽 My Saved Meals</h3>
            <button
              onClick={() => {
                setShowSearch(true);
                setFoods([]); // 🔥 Clear previous search results when adding more
              }}
              className="text-indigo-600 underline"
            >
              + Add more
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myMeals.map((meal) => (
              <div
                key={meal._id}
                className="p-4 border rounded-lg bg-gray-50 shadow-sm flex justify-between items-start"
              >
                <div>
                  <h4 className="font-semibold">{meal.foodName}</h4>
                  <p className="text-sm text-gray-600">{meal.mealType}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(meal.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm">
                    🍳 {meal.calories} kcal | 🥩 {meal.protein}g protein | 🍞 {meal.carbs}g carbs | 🧈 {meal.fat}g fat
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(meal._id)}
                  className="text-red-500 hover:text-red-700"
                  title="Delete meal"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Nutrition;
