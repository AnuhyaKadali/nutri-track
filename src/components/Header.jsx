import React from "react";
import { Link } from "react-router-dom";
import "./Header.css"; // Import CSS file

export default function Header() {
  return (
    <header className="header">
      {/* Left Side: NutriTrack Title */}
      <div className="logo">NutriTrack 🥗</div>

      {/* Center: Navigation Links */}
      <nav className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/bmi">BMI Calculator</Link>
        <Link to="/progress">Progress</Link>
        <Link to="/meals">Meal List</Link>
        <Link to="/workout">Workout</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
