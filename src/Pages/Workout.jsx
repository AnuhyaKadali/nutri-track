import React, { useState } from "react";
import "./Workout.css";

export default function Workout() {
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState(null);

  const workoutPlans = {
    "Weight Loss": {
      color: "#e74c3c",
      exercises: [
        { name: "Cardio - Running/Jogging", duration: "30 minutes", sets: "Daily" },
        { name: "Jump Rope", duration: "15 minutes", sets: "3 sets" },
        { name: "Burpees", duration: "10 reps", sets: "4 sets" },
        { name: "Mountain Climbers", duration: "20 reps", sets: "3 sets" },
        { name: "Cycling", duration: "45 minutes", sets: "3x per week" }
      ]
    },
    "Muscle Gain": {
      color: "#3498db",
      exercises: [
        { name: "Bench Press", duration: "8-12 reps", sets: "4 sets" },
        { name: "Squats", duration: "8-10 reps", sets: "4 sets" },
        { name: "Deadlifts", duration: "6-8 reps", sets: "3 sets" },
        { name: "Pull-ups", duration: "8-12 reps", sets: "3 sets" },
        { name: "Dumbbell Rows", duration: "10-12 reps", sets: "4 sets" }
      ]
    },
    "Healthy Maintenance": {
      color: "#27ae60",
      exercises: [
        { name: "Brisk Walking", duration: "30 minutes", sets: "Daily" },
        { name: "Yoga", duration: "20 minutes", sets: "Daily" },
        { name: "Push-ups", duration: "15 reps", sets: "3 sets" },
        { name: "Planks", duration: "60 seconds", sets: "3 sets" },
        { name: "Stretching", duration: "15 minutes", sets: "Daily" }
      ]
    }
  };

  const handleGenerate = () => {
    if (goal) {
      setPlan(workoutPlans[goal]);
    }
  };

  return (
    <div className="diet-container">
      <h1 className="diet-title">Personalized Workout Plan</h1>
      <div className="diet-form">
        <select value={goal} onChange={(e) => setGoal(e.target.value)}>
          <option value="">-- Select Fitness Goal --</option>
          <option value="Weight Loss">Weight Loss</option>
          <option value="Muscle Gain">Muscle Gain</option>
          <option value="Healthy Maintenance">Healthy Maintenance</option>
        </select>

        <button onClick={handleGenerate}>Generate Workout Plan</button>
      </div>

      {plan && (
        <div
          className="diet-result"
          style={{ borderColor: plan.color }}
        >
          <h2 style={{ color: plan.color }}>Your Workout Routine</h2>
          {plan.exercises.map((exercise, index) => (
            <div className="meal-card" key={index}>
              <h3>{exercise.name}</h3>
              <p><strong>Duration:</strong> {exercise.duration}</p>
              <p><strong>Sets:</strong> {exercise.sets}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
