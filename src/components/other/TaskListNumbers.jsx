import React from "react";

const TaskListNumbers = ({ data }) => {
  return (
    <div className="mt-10 flex justify-between gap-5">
      <div className="rounded-xl w-[45%] py-6 px-9 bg-bg-surface border border-info">
        <h2 className="text-3xl font-semibold text-info">
          {data.taskCount.newTask}
        </h2>
        <h3 className="text-text-secondary">New Task</h3>
      </div>

      <div className="rounded-xl w-[45%] py-6 px-9 bg-bg-surface border border-success">
        <h2 className="text-3xl font-semibold text-success">
          {data.taskCount.completed}
        </h2>
        <h3 className="text-text-secondary">Completed Task</h3>
      </div>

      <div className="rounded-xl w-[45%] py-6 px-9 bg-bg-surface border border-accent">
        <h2 className="text-3xl font-semibold text-accent">
          {data.taskCount.active}
        </h2>
        <h3 className="text-text-secondary">Accepted Task</h3>
      </div>

      <div className="rounded-xl w-[45%] py-6 px-9 bg-bg-surface border border-warning">
        <h2 className="text-3xl font-semibold text-warning">
          {data.taskCount.failed}
        </h2>
        <h3 className="text-text-secondary">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
