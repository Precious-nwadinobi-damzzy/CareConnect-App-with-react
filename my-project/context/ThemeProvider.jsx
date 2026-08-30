import { React, useState, useEffect, useContext, createContext } from "react";

// Three steps in using context in react
// 1) create context
const ThemeContext = createContext();
export default function ThemeProvider({ children }) {
  const currentTheme = localStorage.getItem("theme");
  const [theme, setTheme] = useState(currentTheme || "light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // 2. pass the value to the child components using the provider property from the context variable which in this case is ThemeContext
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
// 3.
export function useTheme() {
  return useContext(ThemeContext);
}
