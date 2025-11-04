import React, { useState } from "react";
import "./BMI.css";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (height && weight) {
      const h = height / 100;
      const result = (weight / (h * h)).toFixed(1);
      setBmi(result);

      if (result < 18.5) setCategory("Underweight");
      else if (result >= 18.5 && result < 25) setCategory("Normal weight");
      else if (result >= 25 && result < 30) setCategory("Overweight");
      else setCategory("Obese");
    }
  };

  return (
    <div className="bmi-page">
      <div className="bmi-card">
        <h2>BMI Calculator</h2>
        <p className="bmi-subtitle">Check your Body Mass Index instantly</p>
        
        <div className="bmi-inputs">
          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <button onClick={calculateBMI}>Calculate</button>
        </div>

        {bmi && (
          <div className="bmi-result">
            <p>Your BMI: <span>{bmi}</span></p>
            <p className="bmi-category">{category}</p>
          </div>
        )}
      </div>
    </div>
  );
}
