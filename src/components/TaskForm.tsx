import { useState } from "react";

const TaskForm = ({ addTask }) => {

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const handleSubmit = () => {

    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      description,
      status: "todo",
    };

    addTask(newTask);

    setTitle("");
    setDescription("");
  };

  return (
    <div
  className="
    relative
    overflow-hidden
    bg-white/10
    backdrop-blur-xl
    border
    border-white/20
    p-8
    rounded-[32px]
    shadow-2xl
    mb-12
  "
>

  {/* Background Glow */}

  <div className="absolute -top-20 -right-20 w-60 h-60 bg-indigo-500 opacity-20 blur-3xl rounded-full"></div>

  <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-500 opacity-20 blur-3xl rounded-full"></div>

  {/* Heading */}

  <div className="relative mb-8">

    <h2
      className="
        text-4xl
        font-extrabold
        bg-gradient-to-r
        from-indigo-400
        to-pink-400
        bg-clip-text
        text-transparent
        mb-2
      "
    >
      Create New Task
    </h2>

    <p className="text-slate-300 text-lg">
      Add your tasks and manage workflow efficiently 🚀
    </p>

  </div>

  {/* Form */}

  <div className="relative flex flex-col gap-6">

    {/* Input */}

    <input
      type="text"
      placeholder="Enter task title..."
      className="
        w-full
        bg-white/10
        border
        border-white/20
        text-white
        placeholder-slate-300
        p-5
        rounded-2xl
        outline-none
        transition-all
        duration-300
        focus:border-indigo-400
        focus:ring-4
        focus:ring-indigo-500/30
        focus:scale-[1.01]
      "
      value={title}
      onChange={(e) =>
        setTitle(e.target.value)
      }
    />

    {/* Textarea */}

    <textarea
      placeholder="Enter task description..."
      rows="5"
      className="
        w-full
        bg-white/10
        border
        border-white/20
        text-white
        placeholder-slate-300
        p-5
        rounded-2xl
        outline-none
        resize-none
        transition-all
        duration-300
        focus:border-pink-400
        focus:ring-4
        focus:ring-pink-500/30
        focus:scale-[1.01]
      "
      value={description}
      onChange={(e) =>
        setDescription(e.target.value)
      }
    />

    {/* Button */}

    <button
      onClick={handleSubmit}
      className="
        bg-gradient-to-r
        from-indigo-500
        via-purple-500
        to-pink-500
        text-white
        py-5
        rounded-2xl
        text-lg
        font-bold
        tracking-wide
        shadow-lg
        hover:scale-[1.02]
        hover:shadow-pink-500/40
        transition-all
        duration-300
      "
    >
      + Add New Task
    </button>

  </div>
</div>
  );
};

export default TaskForm;