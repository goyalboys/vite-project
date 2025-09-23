// src/components/TaskList.tsx
import React, { useContext } from "react";
import { TaskContext } from "./TaskContext";

const TaskList: React.FC = () => {
  const context = useContext(TaskContext);

  if (!context) throw new Error("TaskList must be used within a TaskProvider");

  const { tasks, toggleTask } = context;

  if (tasks.length === 0) {
    return (
      <div className="bg-white p-12 rounded-xl shadow-sm text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks yet</h3>
        <p className="text-gray-600">Add your first task above to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="divide-y divide-gray-100">
        {tasks.map(task => (
          <div key={task.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
            <label className="flex items-center space-x-4 cursor-pointer">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
              />
              <span className={`flex-1 text-lg ${
                task.completed 
                  ? 'line-through text-gray-400' 
                  : 'text-gray-900'
              }`}>
                {task.text}
              </span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
