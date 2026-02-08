import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [date, setDate] = useState("");
  const [assign, setAssign] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const [newTask, setNewTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    setNewTask({
      taskTitle,
      date,
      category,
      description,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    });

    const data = userData;
    data.forEach((elem) => {
      if (assign === elem.name) {
        elem.tasks.push(newTask);
        console.log(elem);
        
      }
    });

    setUserData(data);

    setTaskTitle("");
    setDate("");
    setAssign("");
    setCategory("");
    setDescription("");
  };

  return (
    <div className="mt-6">
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap gap-6 bg-bg-surface border border-border-accent rounded-lg p-6"
      >
        {/* Left */}
        <div className="w-1/2 space-y-4">
          {[
            ["Task Title", taskTitle, setTaskTitle, "Make a UI design"],
            ["Assign To", assign, setAssign, "Employee name"],
            ["Category", category, setCategory, "design, dev, etc."],
          ].map(([label, value, setter, placeholder]) => (
            <div key={label}>
              <h3 className="mb-1 text-sm text-text-muted">{label}</h3>
              <input
                value={value}
                onChange={(e) => setter(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-bg-app border border-border-default rounded px-3 py-2 text-text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
              />
            </div>
          ))}

          <div>
            <h3 className="mb-1 text-sm text-text-muted">Date</h3>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-bg-app border border-border-default rounded px-3 py-2 text-text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
            />
          </div>
        </div>

        {/* Right */}
        <div className="w-1/2">
          <h3 className="mb-1 text-sm text-text-muted">Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-40 bg-bg-app border border-border-default rounded px-3 py-2 text-text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
            placeholder="Task description..."
          />
        </div>

        {/* Button */}
        <div className="w-full flex justify-end">
          <button className="bg-accent hover:bg-accent-soft text-bg-app font-semibold px-6 py-2 rounded transition">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
