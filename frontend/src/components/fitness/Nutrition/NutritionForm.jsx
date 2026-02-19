// frontend/src/components/fitness/Nutrition/NutritionForm.jsx
import React, { useState } from 'react';

const API = 'http://localhost:5000';

const NutritionForm = ({ onSaved, showToast }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState([]); // chosen items to save
  const [mealType, setMealType] = useState('Lunch');
  const token = localStorage.getItem('token');

  const searchFood = async () => {
    if (!query.trim()) return;
    try {
      const res = await fetch(`${API}/api/nutrition/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ query })
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
      showToast?.('Search failed', 'error');
    }
  };

  const addToSelected = (item) => {
    // normalize item fields to match model
    const normalized = {
      name: item.name,
      serving_qty: item.serving_qty || 1,
      serving_unit: item.serving_unit || '',
      calories: Number(item.calories) || 0,
      protein: Number(item.protein) || 0,
      carbs: Number(item.carbs) || 0,
      fat: Number(item.fat) || 0
    };
    setSelected(prev => [...prev, normalized]);
  };

  const removeSelected = (i) => {
    setSelected(prev => prev.filter((_, idx) => idx !== i));
  };

  const saveMeal = async () => {
    if (selected.length === 0) {
      showToast?.('Add at least one food item', 'error');
      return;
    }
    try {
      const res = await fetch(`${API}/api/nutrition`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ mealType, foodItems: selected })
      });
      const data = await res.json();
      if (res.ok) {
        showToast?.('Meal saved', 'success');
        setSelected([]);
        setResults([]);
        setQuery('');
        onSaved?.();
      } else {
        showToast?.(data.message || 'Save failed', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast?.('Save failed', 'error');
    }
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm">
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search food (e.g. 2 eggs, 1 cup rice)"
          className="flex-1 border px-3 py-2 rounded"
        />
        <button onClick={searchFood} className="bg-indigo-600 text-white px-4 rounded">Search</button>
      </div>

      <div className="mt-4 grid md:grid-cols-2 gap-3">
        <div>
          <h4 className="font-semibold mb-2">Results</h4>
          {results.length === 0 ? <p className="text-sm text-gray-400">No results</p> : (
            <div className="space-y-2">
              {results.map((r, idx) => (
                <div key={idx} className="p-3 border rounded flex justify-between items-center">
                  <div>
                    <div className="font-medium">{r.name}</div>
                    <div className="text-sm text-gray-500">{r.serving_qty} {r.serving_unit} • {r.calories} kcal</div>
                  </div>
                  <button onClick={() => addToSelected(r)} className="bg-green-600 text-white px-3 py-1 rounded">Add</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="font-semibold mb-2">Meal Builder</h4>
          <select value={mealType} onChange={(e)=>setMealType(e.target.value)} className="border px-2 py-2 rounded mb-2">
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Snack</option>
          </select>

          <div className="space-y-2">
            {selected.length === 0 ? <p className="text-sm text-gray-400">No items added</p> : selected.map((s,i)=>(
              <div key={i} className="p-2 border rounded flex justify-between">
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-sm text-gray-500">{s.serving_qty} {s.serving_unit} • {s.calories} kcal</div>
                </div>
                <button onClick={()=>removeSelected(i)} className="text-red-600">Remove</button>
              </div>
            ))}
          </div>

          <div className="mt-3 flex justify-end gap-2">
            <button onClick={()=>{ setSelected([]); setResults([]); setQuery(''); }} className="px-3 py-2 border rounded">Clear</button>
            <button onClick={saveMeal} className="px-4 py-2 bg-purple-600 text-white rounded">Save Meal</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionForm;
