import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import NestedComponent from "./NestedComponent";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const appStyle = {
    background: theme === "light" ? "#f0f0f0" : "#333",
    color: theme === "light" ? "#333" : "#f0f0f0",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
    padding: "20px",
  };

  return (
    <div style={appStyle}>
      <h1>Current Theme: {theme}</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <NestedComponent />
    </div>
  );
}

export default App;
