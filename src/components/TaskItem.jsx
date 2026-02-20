function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <li className="flex items-center justify-between bg-white dark:bg-gray-800
      border border-gray-200 dark:border-gray-700
      px-5 py-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">

      {/* Checkbox + Task Text */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-5 h-5 accent-blue-600 cursor-pointer flex-shrink-0"
        />
        <span
          className={`text-base truncate transition-all duration-200 ${
            task.completed
              ? "line-through text-gray-400 dark:text-gray-500"
              : "text-gray-800 dark:text-white"
          }`}
        >
          {task.text}
        </span>
      </div>

      {/* Done Badge + Delete Button */}
      <div className="flex items-center gap-3 ml-3 flex-shrink-0">
        {task.completed && (
          <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700
            dark:text-green-300 px-2 py-1 rounded-full">
            Done ✓
          </span>
        )}
        <button
          onClick={() => deleteTask(task.id)}
          className="w-8 h-8 flex items-center justify-center text-gray-400
            hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30
            rounded-lg transition duration-200"
          title="Delete task"
          aria-label="Delete task"
        >
          ✕
        </button>
      </div>
    </li>
  );
}

export default TaskItem;