import React from "react";

const priorityColors = {
  High: "bg-red-500 text-white",
  Medium: "bg-yellow-500 text-black",
  Low: "bg-green-500 text-white",
};

const completedPriorityColors = {
  High: "bg-red-200 text-red-700",
  Medium: "bg-yellow-200 text-yellow-700",
  Low: "bg-green-200 text-green-700",
};

const PriorityBadge = ({ level, completed = false }) => {
  const colors = completed ? completedPriorityColors : priorityColors;
  
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[level] || "bg-gray-400 text-white"}`}>
      {level}
    </span>
  );
};

export default PriorityBadge;