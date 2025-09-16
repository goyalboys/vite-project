// import React, { createContext, useState } from "react";

// export const TaskContext = createContext();

// export const TaskProvider = ({ children }) => {
//   const [tasks, setTasks] = useState([]);

//   const addTask = (text) => {
//     setTasks([...tasks, { id: Date.now(), text, completed: false }]);
//   };

//   const toggleTask = (id) => {
//     setTasks(tasks.map(task =>
//       task.id === id ? { ...task, completed: !task.completed } : task
//     ));
//   };

//   return (
//     <TaskContext.Provider value={{ tasks, addTask, toggleTask }}>
//       {children}
//     </TaskContext.Provider>
//   );
// };


import React, { createContext, useState, type ReactNode } from "react";

// Type for a task
export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

// Type for context
interface TaskContextType {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: number) => void;
}

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Provider Props
interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {
    setTasks(prev => [...prev, { id: Date.now(), text, completed: false }]);
  };

  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
};
