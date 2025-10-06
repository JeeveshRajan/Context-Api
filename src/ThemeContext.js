import React, { createContext, useState } from "react";

// 1️⃣ Create Context
export const ThemeContext = createContext();

// 2️⃣ Create a Provider component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // default theme

  // Function to toggle theme
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children} {/* children components will have access to theme */}
    </ThemeContext.Provider>
  );
};
