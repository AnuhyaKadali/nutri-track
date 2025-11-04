import React from "react";

export default function Home() {
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Welcome to NutriTrack 🥗</h1>
      <p style={styles.subtitle}>
        Track your health, meals, and progress all in one place!
      </p>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "calc(100vh - 70px)", // full screen minus navbar height
    textAlign: "center",
  },
  title: {
    fontSize: "3rem",
    fontWeight: "bold",
    color: "#1f2d3d",
  },
  subtitle: {
    fontSize: "1.2rem",
    marginTop: "1rem",
    color: "#3c4858",
  },
};
