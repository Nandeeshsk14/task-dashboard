import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  // Read saved preference from localStorage on first load
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  // Save to localStorage every time darkMode changes
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    // Adding the "dark" class here activates ALL dark: Tailwind variants globally
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-2xl mx-auto px-4 py-10">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">
              📋 Task Dashboard
            </h1>
            <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
          <Dashboard />
        </div>
      </div>
    </div>
  );
}

export default App;