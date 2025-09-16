// import { useContext } from "react";
// import { TaskContext } from "./TaskContext";

// const TaskList = () => {
//   const { tasks, toggleTask } = useContext(TaskContext);

//   return (
//     <ul>
//       {tasks.map(task => (
//         <li key={task.id}>
//           <label>
//             <input
//               type="checkbox"
//               checked={task.completed}
//               onChange={() => toggleTask(task.id)}
//             />
//             {task.text}
//           </label>
//         </li>
//       ))}
//     </ul>
//   );
// };

// export default TaskList;


import React, { useContext } from "react";
import { TaskContext } from "./TaskContext";

const TaskList: React.FC = () => {
  const context = useContext(TaskContext);

  if (!context) throw new Error("TaskList must be used within a TaskProvider");

  const { tasks, toggleTask } = context;

  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          <label>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            {task.text}
          </label>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
