import TaskCard from "./TaskCard";

const Column = ({
  title,
  tasks,
  moveTask,
  deleteTask,
}) => {

  return (
    <div
      className="
        relative
        overflow-hidden
        bg-white/10
        backdrop-blur-2xl
        border
        border-white/10
        rounded-[32px]
        p-6
        min-h-[650px]
        shadow-2xl
        transition-all
        duration-300
        hover:border-indigo-400/30
      "
    >

      {/* Glow Effects */}

      <div className="absolute -top-20 -right-20 w-52 h-52 bg-indigo-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="absolute -bottom-20 -left-20 w-52 h-52 bg-pink-500 opacity-20 blur-3xl rounded-full"></div>

      {/* Column Header */}

      <div className="relative mb-8">

        <div className="flex items-center justify-between">

          <h2
            className="
              text-3xl
              font-extrabold
              text-white
              tracking-wide
            "
          >
            {title}
          </h2>

          {/* Task Count */}

          <div
            className="
              bg-white/10
              border
              border-white/10
              px-4
              py-2
              rounded-2xl
              text-white
              text-sm
              font-semibold
              shadow-lg
            "
          >
            {tasks.length} Tasks
          </div>

        </div>

        {/* Decorative Line */}

        <div
          className="
            mt-4
            h-[4px]
            w-full
            rounded-full
            bg-gradient-to-r
            from-indigo-500
            via-purple-500
            to-pink-500
          "
        ></div>

      </div>

      {/* Task List */}

      <div className="relative flex flex-col gap-6">

        {tasks.length === 0 ? (

          <div
            className="
              flex
              flex-col
              items-center
              justify-center
              mt-24
              text-center
            "
          >

            {/* Empty Icon */}

            <div
              className="
                w-24
                h-24
                flex
                items-center
                justify-center
                rounded-full
                bg-white/10
                border
                border-white/10
                text-5xl
                mb-6
              "
            >
              📋
            </div>

            <h3
              className="
                text-2xl
                font-bold
                text-white
                mb-2
              "
            >
              No Tasks Available
            </h3>

            <p className="text-slate-300 text-lg">
              Add a new task to get started 🚀
            </p>

          </div>

        ) : (

          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              moveTask={moveTask}
              deleteTask={deleteTask}
            />
          ))

        )}

      </div>
    </div>
  );
};

export default Column;