import { useState } from "react";

const Tasks = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      title,
      deadline,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    addTask(newTask); // parent থেকে পাওয়া function call করব
    setTitle("");
    setDeadline("");
    setPriority("Medium");
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 flex gap-10 ">
      <form
        onSubmit={handleSubmit}
        className="border w-5/12 p-5 h-auto space-y-5 rounded-xl"
      >
     

        <div className="gap-3 w-full flex flex-col">
          <label className="text-xl font-bold">Task Name *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-1 border rounded-xl"
            required
          />
        </div>

        <div className="gap-3 w-full flex flex-col">
          <label className="text-xl font-bold">Deadline *</label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="p-1 border rounded-xl"
            required
          />
        </div>

        <div className="gap-3 w-full flex flex-col ">
          <label className="text-xl font-bold">Priority *</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full p-1 border rounded-xl h-auto"
          >
            <option >High</option>
            <option >Medium</option>
            <option >Low</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary rounded-xl w-full">
          Add to Tasks
        </button>
      </form>
      <div className="bg-black rounded-xl w-full grid items-center text-center text-8xl font-bold text-white">Cards</div>
    </div>
  );
};

export default Tasks;
