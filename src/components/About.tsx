// src/components/About.tsx
import React, { useContext, useEffect, useState } from "react";
import { TaskProvider, TaskContext } from "./TaskContext";
import TaskList from "./TaskList";

const AppContent: React.FC = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("AppContent must be used within a TaskProvider");

  const { tasks, addTask } = context;
  const [input, setInput] = useState<string>("");
  const [completedCount, setCompletedCount] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      addTask(input);
      setInput("");
    }
  };

  useEffect(() => {
    setCompletedCount(tasks.filter(task => task.completed).length);
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Tasks</h1>
          <p className="text-gray-600">Stay organized and get things done</p>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{tasks.length}</div>
            <div className="text-sm text-gray-600">Total</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{completedCount}</div>
            <div className="text-sm text-gray-600">Done</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">{tasks.length - completedCount}</div>
            <div className="text-sm text-gray-600">Pending</div>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
            <button 
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Add
            </button>
          </form>
        </div>

        {/* Task List */}
        <TaskList />
      </div>
    </div>
  );
};

export const About: React.FC = () => (
  <TaskProvider>
    <AppContent />
  </TaskProvider>
);

