import { useState, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

function Dashboard() {
  // Lazy initializer: reads localStorage ONCE on mount only
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Sync tasks to localStorage whenever the array changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ADD: create task object with unique id and append it
  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false };
    setTasks((prev) => [...prev, newTask]);
  };

  // DELETE: keep every task except the one with matching id
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // TOGGLE: flip the completed boolean on the matching task
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div>
      <TaskForm addTask={addTask} />

      {/* Summary bar — only shows if tasks exist */}
      {totalCount > 0 && (
        <div className="flex items-center justify-between mb-4 px-1">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              {totalCount}
            </span>{" "}
            {totalCount === 1 ? "task" : "tasks"} total,{" "}
            <span className="font-semibold text-green-600 dark:text-green-400">
              {completedCount}
            </span>{" "}
            completed
          </p>
          {completedCount > 0 && (
            <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-1 rounded-full">
              {Math.round((completedCount / totalCount) * 100)}% done
            </span>
          )}
        </div>
      )}

      {/* Empty state or task list */}
      {totalCount === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🗒️</p>
          <p className="text-gray-400 dark:text-gray-500 text-lg">
            No tasks yet. Add one above!
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleTask={toggleTask}
              deleteTask={deleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;