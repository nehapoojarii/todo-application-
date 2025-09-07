import React from "react";
import { useTasks } from "../context/TaskContext";

const TaskStats = () => {
  const { tasks } = useTasks();
  
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const highPriorityTasks = tasks.filter(task => task.priority === "High" && !task.completed).length;
  const overdueTasks = tasks.filter(task => {
    const taskDate = new Date(task.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return taskDate < today && !task.completed;
  }).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-white rounded-lg shadow-md p-4 text-center">
        <div className="text-2xl font-bold text-blue-600">{totalTasks}</div>
        <div className="text-sm text-gray-600">Total Tasks</div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4 text-center">
        <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
        <div className="text-sm text-gray-600">Completed</div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4 text-center">
        <div className="text-2xl font-bold text-orange-600">{pendingTasks}</div>
        <div className="text-sm text-gray-600">Pending</div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-4 text-center">
        <div className="text-2xl font-bold text-purple-600">{completionRate}%</div>
        <div className="text-sm text-gray-600">Completion</div>
      </div>
      
      {(highPriorityTasks > 0 || overdueTasks > 0) && (
        <>
          {highPriorityTasks > 0 && (
            <div className="bg-white rounded-lg shadow-md p-4 text-center border-l-4 border-red-500">
              <div className="text-2xl font-bold text-red-600">{highPriorityTasks}</div>
              <div className="text-sm text-gray-600">High Priority</div>
            </div>
          )}
          
          {overdueTasks > 0 && (
            <div className="bg-white rounded-lg shadow-md p-4 text-center border-l-4 border-red-500">
              <div className="text-2xl font-bold text-red-600">{overdueTasks}</div>
              <div className="text-sm text-gray-600">Overdue</div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TaskStats;