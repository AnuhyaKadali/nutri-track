import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header"; 
import Footer from "./components/Footer";
import Login from "./Pages/Login";
import Home from "./Pages/Home";
import BMI from "./Pages/BMI";
import Progress from "./Pages/Progress";
import MealList from "./Pages/MealListPage";
import Workout from "./Pages/Workout";
import Contact from "./Pages/Contact";

export default function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("nutritrack-user");
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <Router>
      {user && <Header />} {/* ✅ Show Header only if logged in */}

      <Routes>
        {/* Default route */}
        <Route
          path="/"
          element={user ? <Navigate to="/home" /> : <Login setUser={setUser} />}
        />

        {/* Login Route */}
        <Route path="/login" element={<Login setUser={setUser} />} />

        {/* Protected Routes with Header */}
        {user && (
          <>
            <Route path="/home" element={<Home />} />
            <Route path="/bmi" element={<BMI />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/meals" element={<MealList />} />
            <Route path="/workout" element={<Workout />} />
            <Route path="/contact" element={<Contact />} />
          </>
        )}

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {user && <Footer />} {/* ✅ Render Footer at the bottom */}
    </Router>
  );
}
