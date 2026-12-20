import { useState } from "react";

const ToDo = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (task === "") return;

    const newTask = {
      id: Date.now(),
      task: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  // Complete Task
  const completeTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex justify-center items-center p-5">
      <div className="w-full max-w-lg border border-gray-300 rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-2">Todo List</h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Enter a new task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 min-w-0 border border-gray-300 rounded-md px-3 py-2 outline-none focus:border-black"
          />

          <button
            onClick={addTask}
            className="border border-black px-4 py-2 rounded-md hover:bg-black hover:text-white transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {tasks.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 border border-gray-200 rounded-md p-3"
            >
              {/* Task Name */}
              <span
                className={`flex-1 break-words ${
                  item.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {item.task}
              </span>

              {/* Complete Button */}
              <button
                onClick={() => completeTask(item.id)}
                className="text-sm text-green-600 hover:underline"
              >
                {item.completed ? "Undo" : "Complete"}
              </button>

              {/* Delete Button */}
              <button
                onClick={() => deleteTask(item.id)}
                className="text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ToDo;
