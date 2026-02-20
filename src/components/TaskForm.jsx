import { useState } from "react";

function TaskForm({ addTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();              // prevent page reload
    if (input.trim() === "") return; // block empty submissions
    addTask(input.trim());           // call parent handler
    setInput("");                    // reset field
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600
          bg-white dark:bg-gray-800 text-gray-800 dark:text-white
          placeholder-gray-400 dark:placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800
          text-white font-semibold rounded-xl transition duration-200 shadow-sm"
      >
        Add
      </button>
    </form>
  );
}

export default TaskForm;