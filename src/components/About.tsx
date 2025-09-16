// // export  function About() {
    
// //   return <h1>About Page</h1>;
// // }


// import { useContext, useState, useEffect } from "react";
// import { TaskProvider, TaskContext } from "./TaskContext";
// import TaskList from "./TaskList";

// const AppContent = () => {
//   const { tasks, addTask } : any = useContext(TaskContext);
//   const [input, setInput] = useState("");
//   const [completedCount, setCompletedCount] = useState(0);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (input.trim()) {
//       addTask(input);
//       setInput("");
//     }
//   };

//   useEffect(() => {
//     // This runs every time the task list changes
//     setCompletedCount(tasks.filter(task => task.completed).length);
//   }, [tasks]);

//   return (
//     <div>
//       <h1>Task Tracker</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Add task..."
//         />
//         <button type="submit">Add</button>
//       </form>
//       <TaskList />
//       <p>✅ Completed Tasks: {completedCount}</p>
//     </div>
//   );
// };

// export const About = () => (
//   <TaskProvider>
//     <AppContent />
//   </TaskProvider>
// );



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
    <div>
      <h1>Task Tracker</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task..."
        />
        <button type="submit">Add</button>
      </form>
      <TaskList />
      <p>✅ Completed Tasks: {completedCount}</p>
    </div>
  );
};

export const About: React.FC = () => (
  <TaskProvider>
    <AppContent />
  </TaskProvider>
);

// export default App;

