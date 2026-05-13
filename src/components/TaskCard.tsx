const TaskCard = ({
  task,
  moveTask,
  deleteTask,
}) => {

  return (
    <div
      className="
        relative
        overflow-hidden
        bg-white/10
        backdrop-blur-xl
        border
        border-white/20
        rounded-[30px]
        p-6
        shadow-2xl
        hover:scale-[1.02]
        hover:shadow-indigo-500/30
        transition-all
        duration-300
      "
    >

      {/* Glow Effects */}

      <div className="absolute -top-16 -right-16 w-40 h-40 bg-indigo-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-pink-500 opacity-20 blur-3xl rounded-full"></div>

      {/* Task Status Badge */}

      <div className="relative flex justify-between items-center mb-5">

        <span
          className={`
            px-4
            py-2
            rounded-full
            text-sm
            font-semibold
            tracking-wide

            ${
              task.status === "todo"
                ? "bg-slate-500/20 text-slate-200"
                : task.status === "inprogress"
                ? "bg-yellow-500/20 text-yellow-300"
                : "bg-green-500/20 text-green-300"
            }
          `}
        >
          {task.status === "todo"
            ? "To Do"
            : task.status === "inprogress"
            ? "In Progress"
            : "Done"}
        </span>

      </div>

      {/* Task Title */}

      <h3
        className="
          relative
          text-3xl
          font-extrabold
          text-white
          mb-4
          leading-snug
        "
      >
        {task.title}
      </h3>

      {/* Description */}

      <p
        className="
          relative
          text-slate-300
          text-[16px]
          leading-relaxed
          mb-8
        "
      >
        {task.description}
      </p>

      {/* Buttons */}

      <div className="relative flex flex-wrap gap-3">

        {task.status !== "todo" && (
          <button
            onClick={() =>
              moveTask(task.id, "todo")
            }
            className="
              bg-slate-500/20
              text-slate-200
              px-5
              py-3
              rounded-2xl
              font-medium
              hover:bg-slate-500/40
              transition-all
              duration-300
            "
          >
            To Do
          </button>
        )}

        {task.status !== "inprogress" && (
          <button
            onClick={() =>
              moveTask(task.id, "inprogress")
            }
            className="
              bg-yellow-500/20
              text-yellow-300
              px-5
              py-3
              rounded-2xl
              font-medium
              hover:bg-yellow-500/40
              transition-all
              duration-300
            "
          >
            In Progress
          </button>
        )}

        {task.status !== "done" && (
          <button
            onClick={() =>
              moveTask(task.id, "done")
            }
            className="
              bg-green-500/20
              text-green-300
              px-5
              py-3
              rounded-2xl
              font-medium
              hover:bg-green-500/40
              transition-all
              duration-300
            "
          >
            Done
          </button>
        )}

        {/* Delete Button */}

        <button
          onClick={() =>
            deleteTask(task.id)
          }
          className="
            bg-red-500/20
            text-red-300
            px-5
            py-3
            rounded-2xl
            font-medium
            hover:bg-red-500/40
            transition-all
            duration-300
          "
        >
          Delete
        </button>

      </div>
    </div>
  );
};

export default TaskCard;