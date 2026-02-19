// frontend/src/components/fitness/Nutrition/NutritionList.jsx
import React from 'react';

const NutritionList = ({ meals, onDelete }) => {
  if (!meals || meals.length === 0) {
    return <p className="text-sm text-gray-500">No saved meals yet.</p>;
  }

  return (
    <div className="space-y-4">
      {meals.map(meal => (
        <div key={meal._id} className="bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-semibold">{meal.mealType} • {new Date(meal.date).toLocaleString()}</h4>
              <div className="text-sm text-gray-600">Total: {meal.totalCalories} kcal</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>onDelete(meal._id)} className="text-red-600">Delete</button>
            </div>
          </div>

          <div className="mt-3 grid gap-2">
            {meal.foodItems.map((f,i)=>(
              <div key={i} className="flex justify-between text-sm text-gray-700 border-t pt-2">
                <div>{f.name} ({f.serving_qty} {f.serving_unit})</div>
                <div>{f.calories} kcal — P:{f.protein} / C:{f.carbs} / F:{f.fat}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default NutritionList;
