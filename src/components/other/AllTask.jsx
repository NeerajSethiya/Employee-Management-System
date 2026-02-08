import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  return (
    <div className="mt-6 bg-bg-surface p-6 rounded-lg border border-border-default">
      {/* Header row */}
      <div className="mb-3 py-3 px-4 flex justify-between rounded bg-bg-elevated text-text-secondary">
        <h3 className="w-1/5 font-medium">New Task</h3>
        <h5 className="w-1/5 font-medium">Active Task</h5>
        <h5 className="w-1/5 font-medium">Completed</h5>
        <h5 className="w-1/5 font-medium">Failed</h5>
        <h2 className="w-1/5 font-medium">Employee</h2>
      </div>

      <div className="overflow-auto">
        {userData.map((elem, idx) => (
          <div
            key={idx}
            className="mb-2 py-3 px-4 flex justify-between rounded bg-bg-surface border border-border-default"
          >
            <h2 className="w-1/5 font-medium">{elem.name}</h2>
            <h3 className="w-1/5 font-medium text-info">
              {elem.taskCount.newTask}
            </h3>
            <h5 className="w-1/5 font-medium text-warning">
              {elem.taskCount.active}
            </h5>
            <h5 className="w-1/5 font-medium text-success">
              {elem.taskCount.completed}
            </h5>
            <h5 className="w-1/5 font-medium text-error">
              {elem.taskCount.failed}
            </h5>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
