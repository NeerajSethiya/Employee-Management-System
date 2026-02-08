import React from "react";

const AcceptTask = ({ data }) => {
  return (
    <div className="shrink-0 h-full w-80 p-5 rounded-xl bg-bg-surface border border-border-accent">
      <div className="flex justify-between items-center">
        <h3 className="px-3 py-1 text-sm rounded bg-accent/20 text-accent">
          {data.category}
        </h3>
        <h4 className="text-sm text-text-muted">{data.date}</h4>
      </div>

      <h2 className="mt-5 text-2xl font-semibold text-text-primary">
        {data.title}
      </h2>

      <p className="text-sm mt-2 text-text-secondary">
        {data.description}
      </p>

      <div className="flex justify-between mt-4">
        <button className="bg-success hover:bg-success/80 text-bg-app py-1.5 px-3 text-sm rounded transition">
          Mark as Completed
        </button>
        <button className="bg-error hover:bg-error/80 text-white py-1.5 px-3 text-sm rounded transition">
          Mark as Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
