import React, { useState } from "react";
import "./Progress.css";

export default function Progress() {
  const [meals, setMeals] = useState([]);
  const [mealInput, setMealInput] = useState("");
  const [consumed, setConsumed] = useState(0);
  const goal = 2000; // daily goal

  // Meal database with calories
  const mealDatabase = {
    rice: 130, chapati: 70, dosa: 180, idli: 60, paratha: 210, poha: 160,
    upma: 180, pulao: 250, biryani: 300, noodles: 220, pasta: 220, bread: 80,
    sandwich: 250, pizza: 285, burger: 295, chicken: 250, fish: 200, mutton: 294,
    egg: 78, paneer: 265, tofu: 144, dal: 120, rajma: 127, chole: 130, sprouts: 100,
    salad: 90, potato: 130, tomato: 22, cucumber: 16, carrot: 41, spinach: 23,
    broccoli: 55, cauliflower: 25, apple: 52, banana: 105, orange: 62, mango: 150,
    grapes: 69, watermelon: 30, papaya: 59, pineapple: 50, strawberry: 33, milk: 120,
    curd: 98, buttermilk: 40, cheese: 113, butter: 102, samosa: 262, pakora: 200,
    chips: 152, chocolate: 210, icecream: 207, cake: 240, biscuit: 50, popcorn: 100,
    tea: 40, coffee: 60, juice: 110, smoothie: 150, cold_drink: 140, lassi: 220,
  };

  const addMeal = () => {
    const mealName = mealInput.trim().toLowerCase();
    if (!mealName) return;
    if (mealDatabase[mealName]) {
      const calories = mealDatabase[mealName];
      setMeals([...meals, { name: mealName, calories }]);
      setConsumed(consumed + calories);
      setMealInput("");
    } else {
      alert("Meal not found! Try another food.");
    }
  };

  const progress = Math.min((consumed / goal) * 100, 100).toFixed(1);
  const suggestedMeals = Object.keys(mealDatabase).filter((meal) =>
    meal.includes(mealInput.toLowerCase())
  );

  return (
    <div className="progress-container">
      <h2>Daily Nutrition Progress</h2>

      {/* Circular Progress */}
      <div className="progress-ring">
        <svg>
          <circle cx="80" cy="80" r="70"></circle>
          <circle
            cx="80"
            cy="80"
            r="70"
            style={{ strokeDashoffset: 440 - (440 * progress) / 100 }}
          ></circle>
        </svg>
        <div className="progress-text">{progress}%</div>
      </div>
      <p className="calories">{consumed} / {goal} kcal</p>

      {/* Meal Input */}
      <div className="meal-inputs">
        <input
          type="text"
          placeholder="Enter meal name"
          value={mealInput}
          onChange={(e) => setMealInput(e.target.value)}
        />
        <button onClick={addMeal}>Add Meal</button>
        {mealInput && suggestedMeals.length > 0 && (
          <ul className="suggestions">
            {suggestedMeals.slice(0, 5).map((meal, index) => (
              <li key={index} onClick={() => setMealInput(meal)}>
                {meal}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Meal Cards */}
      <div className="meal-cards">
        {meals.map((meal, index) => (
          <div key={index} className="meal-card">
            <h4>{meal.name}</h4>
            <p>{meal.calories} kcal</p>
          </div>
        ))}
      </div>
    </div>
  );
}
 