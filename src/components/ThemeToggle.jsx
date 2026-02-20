function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode((prev) => !prev)}
      className="flex items-center gap-2 px-4 py-2 rounded-xl
        bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white
        font-medium hover:opacity-80 active:scale-95 transition duration-200"
      aria-label="Toggle theme"
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default ThemeToggle;