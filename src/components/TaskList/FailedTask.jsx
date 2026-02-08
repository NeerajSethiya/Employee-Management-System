import React from "react";

const FailedTask = ({ data }) => {
  return (
    <div className="shrink-0 h-full w-80 p-5 rounded-xl bg-bg-surface border border-error">
      <div className="flex justify-between items-center">
        <h3 className="px-3 py-1 text-sm rounded bg-error/20 text-error">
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

      <div className="mt-4">
        <button className="w-full bg-error/20 text-error py-2 rounded cursor-default">
          Failed
        </button>
      </div>
    </div>
  );
};

export default FailedTask;
