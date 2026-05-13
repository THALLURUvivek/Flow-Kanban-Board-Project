import { useEffect, useReducer } from "react";

import TaskForm from "./components/TaskForm";
import Column from "./components/Column";

import {
  initialState,
  taskReducer,
} from "./reducer/taskReducer";

function App() {

  const [state, dispatch] = useReducer(
    taskReducer,
    initialState
  );

  /* Local Storage */

  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(state.tasks)
    );

  }, [state.tasks]);

  /* Add Task */

  const addTask = (task) => {

    dispatch({
      type: "ADD_TASK",
      payload: task,
    });

  };

  /* Delete Task */

  const deleteTask = (id) => {

    dispatch({
      type: "DELETE_TASK",
      payload: id,
    });

  };

  /* Move Task */

  const moveTask = (id, status) => {

    dispatch({
      type: "MOVE_TASK",
      payload: { id, status },
    });

  };

  return (
    <div className="min-h-screen bg-slate-950 p-8">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

       <div className="text-center mb-16 relative">

  {/* Glow Effect */}

  <div className="absolute inset-0 flex justify-center">
    <div className="w-72 h-72 bg-indigo-500 opacity-20 blur-3xl rounded-full"></div>
  </div>

  {/* Main Heading */}

  <h1
    className="
      relative
      text-5xl
      md:text-7xl
      font-extrabold
      tracking-wide
      bg-gradient-to-r
      from-indigo-400
      via-purple-400
      to-pink-400
      bg-clip-text
      text-transparent
      drop-shadow-lg
      animate-pulse
    "
  >
    Flow Kanban Board
  </h1>

  {/* Subtitle */}

  <p
    className="
      relative
      mt-5
      text-slate-300
      text-lg
      md:text-xl
      font-medium
      tracking-wide
    "
  >
    Organize, track and manage your workflow efficiently 🚀
  </p>

  {/* Small Decorative Line */}

  <div className="flex justify-center mt-6">
    <div className="w-32 h-1 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"></div>
  </div>

</div>

        {/* TASK FORM */}

        <TaskForm addTask={addTask} />

        {/* KANBAN COLUMNS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          <Column
            title="To Do"
            tasks={state.tasks.filter(
              (task) => task.status === "todo"
            )}
            moveTask={moveTask}
            deleteTask={deleteTask}
          />

          <Column
            title="In Progress"
            tasks={state.tasks.filter(
              (task) =>
                task.status === "inprogress"
            )}
            moveTask={moveTask}
            deleteTask={deleteTask}
          />

          <Column
            title="Done"
            tasks={state.tasks.filter(
              (task) => task.status === "done"
            )}
            moveTask={moveTask}
            deleteTask={deleteTask}
          />

        </div>
      </div>
    </div>
  );
}

export default App;
